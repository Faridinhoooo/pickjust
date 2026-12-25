/** Test de collecte STRICTEMENT synthétique : aucune consultation d'une boutique. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { openDb } from "../src/lib/db";
import type { PriceObservation, PriceSource } from "../src/lib/dated-prices";
import { assertOfficialSchedule, buildOfficialEvidence, captureKnownCatalog, officialUrlAllowed, writeOfficialArtifact } from "../scripts/prix/official-artifact";

const start = "2026-12-25T05:00:00.000Z";
const observed = "2026-12-25T05:01:00.000Z";
const collectedEnd = "2026-12-25T05:02:00.000Z";
const checkStart = "2026-12-25T05:03:00.000Z";
const checked = "2026-12-25T05:04:00.000Z";
const end = "2026-12-25T05:05:00.000Z";
const old = "2026-12-24T05:01:00.000Z";
const model = "samsung-galaxy-fixture";
const config = model + "-128";
const sku = "SM-A999BZXAAEUB";
const url = "https://www.samsung.com/fr/smartphones/galaxy-a/galaxy-fixture-blue-128gb-sm-a999bzxaaeub/";
const id = "samsung-fr:galaxy-fixture-blue-128gb-sm-a999bzxaaeub";
const apple = "apple-iphone-fixture";
const appleId = "apple-refurb-fr:FIX1/A";
const appleUrl = "https://www.apple.com/fr/shop/product/fix1/a/iPhone-Fixture-128-Go-reconditionn%C3%A9-noir";
const source = (id: string, label: string, reuse: PriceSource["reuse"] = "approuvee"): PriceSource => ({
  id, label, reuse, kind: "boutique_officielle", basis: "fixture", conditions: "", scope: "", frequency: "", reviewedAt: null,
});
const sources = [
  source("samsung-fr", "Samsung"), source("apple-store-fr", "Apple neuf"),
  source("apple-refurb-fr", "Apple reconditionné"), source("google-store-fr", "Google"),
  source("ebay-fr", "eBay"), source("xiaomi-fr", "Xiaomi"),
];
const temps: string[] = [];
const dbs: ReturnType<typeof openDb>[] = [];
afterEach(() => {
  for (const db of dbs.splice(0)) db.close();
  for (const temp of temps.splice(0)) fs.rmSync(temp, { recursive: true, force: true });
});

const row = { id, source: "samsung-fr", config_id: config, condition: "neuf", seller: "Samsung", platform: "samsung.com/fr",
  price: 432.12, mandatory_fees: 0, shipping: 0, grade: null, url, available: 1, checked_at: observed,
  is_test: 0, market: "FR", stock: "en_stock", capacity_status: "confirmee", variant_check: "ok", variant_checked_at: checked,
  is_demo: 0, currency: "EUR", price_conditions: null, variant_label: "Code " + sku, ram_gb: null };
type Value = string | number | null;
function setup(overrides: Record<string, Value> = {}, runStatus = "ok") {
  const db = openDb(":memory:"); dbs.push(db);
  const modelIns = db.prepare("INSERT INTO models(id,brand_id,name,release_scope,fr_status,created_at,updated_at) VALUES (?,?,?,'fr','confirme',?,?)");
  for (const [b, m] of [["samsung", model], ["apple", apple], ["google", "google-pixel-fixture"], ["xiaomi", "xiaomi-fixture"]]) {
    db.prepare("INSERT INTO brands(id,name) VALUES (?,?)").run(b,b); modelIns.run(m,b,"Fictif",start,start);
    db.prepare("INSERT INTO configs(id,model_id,storage_gb) VALUES (?,?,128)").run(m+"-128",m);
  }
  db.prepare("INSERT INTO configs(id,model_id,storage_gb) VALUES (?,?,256)").run(model+"-256",model);
  db.prepare("INSERT INTO configs(id,model_id,storage_gb) VALUES (?,?,0)").run("google-pixel-fixture-0","google-pixel-fixture");
  const baseline = captureKnownCatalog(db);
  const add = (o: Record<string, Value>) => {
    const keys = Object.keys(o);
    db.prepare(`INSERT INTO offers(${keys.join(",")}) VALUES (${keys.map(() => "?").join(",")})`).run(...Object.values(o));
  };
  const run = db.prepare("INSERT INTO import_runs(source,started_at,finished_at,status) VALUES (?,?,?,?)");
  for (const [name, status] of [["Samsung Shop FR",runStatus], ["Apple reconditionné FR","ok"], ["Apple Store FR (neuf)","ok"], ["Google Store FR","ok"]])
    run.run(name,start,collectedEnd,status);
  run.run("Contrôle des pages vendeurs",checkStart,end,"ok");
  add({ ...row, ...overrides });
  const result = (p: PriceObservation[] = [], s = sources) => buildOfficialEvidence(db, baseline, s, p, start, end);
  return { db, baseline, result, add };
}
describe("admission du pilote officiel sans dispatch ni rejeu", () => {
  const valid = { GITHUB_ACTIONS: "true", GITHUB_EVENT_NAME: "schedule", GITHUB_REF: "refs/heads/main",
    GITHUB_REPOSITORY: "Faridinhoooo/pickjust", GITHUB_RUN_ATTEMPT: "1" };
  it("admet exactement le premier passage planifié", () => {
    expect(() => assertOfficialSchedule(valid, "17 5 * * *")).not.toThrow();
  });
  for (const [field, value] of Object.entries({ GITHUB_ACTIONS: "false", GITHUB_EVENT_NAME: "workflow_dispatch",
    GITHUB_REF: "refs/heads/foreign", GITHUB_REPOSITORY: "other/fork", GITHUB_RUN_ATTEMPT: "2" })) {
    it("refuse " + field, () => {
      expect(() => assertOfficialSchedule({ ...valid, [field]: value }, "17 5 * * *")).toThrow(/planifiée/);
    });
  }
  it("refuse ancien horaire ou horaire absent", () => {
    for (const schedule of ["0 5 * * *", undefined]) {
      expect(() => assertOfficialSchedule(valid, schedule)).toThrow(/planifiée/);
    }
  });
  it("refuse une exécution locale de l'entrée avant la collecte", () => {
    expect(() => execFileSync(process.execPath, ["--import", "tsx", "scripts/import.ts", "--official-price-artifact"],
      { env: { ...process.env, GITHUB_ACTIONS: "false" }, stdio: "pipe" })).toThrow(/planifiée/);
  });
});

describe("artefact des boutiques officielles : constats stricts", () => {
  it("exporte le constat exact en lecture seule, sans transformer la date ni les frais", () => {
    const { db, result } = setup();
    const before = db.prepare("SELECT * FROM offers").all();
    const e = result();
    expect(e.observations).toHaveLength(1);
    expect(e.observations[0]).toMatchObject({ id: id+"@"+observed, modelId: model, storageGb: 128, sourceId: "samsung-fr",
      observedAt: observed, importedAt: end, price: 432.12, shipping: 0, mandatoryFees: 0, method: "collecteur", variantCheck: "ok" });
    expect(e.sources["samsung-fr"]).toMatchObject({ status: "ok", seen: 1, accepted: 1, totalKnown: 1, duplicates: 0 });
    expect(db.prepare("SELECT * FROM offers").all()).toEqual(before);
    expect(db.prepare("SELECT COUNT(*) AS n FROM price_observations").get()?.n).toBe(0);
  });
  it("garde les frais inconnus à null et ne les compte pas comme un total", () => {
    const e = setup({ shipping: null, mandatory_fees: null }).result();
    expect(e.observations[0]).toMatchObject({ shipping: null, mandatoryFees: null });
    expect(e.sources["samsung-fr"].totalKnown).toBe(0);
  });
  it("accepte un produit Apple reconditionné précis, pas le lien de collection", () => {
    const { result, add } = setup();
    add({ ...row, source: "apple-refurb-fr", id: appleId, config_id: apple+"-128", condition: "reconditionne", seller: "Apple",
      platform: "Apple Store – produits reconditionnés", url: appleUrl, grade: "Reconditionné par Apple (programme officiel, sans grade esthétique publié)", variant_label: null });
    expect(result().observations.find((o)=>o.sourceId === "apple-refurb-fr")).toMatchObject({ id: appleId+"@"+observed, modelId: apple, storageGb:128 });
  });
  it("source en échec : seule une autre source valide peut ajouter un constat", () => {
    const { result, add } = setup({}, "echec");
    add({ ...row, source: "apple-refurb-fr", id: appleId, config_id: apple+"-128", condition: "reconditionne", seller: "Apple",
      platform: "Apple Store – produits reconditionnés", url: appleUrl, grade: "Reconditionné par Apple (programme officiel, sans grade esthétique publié)", variant_label: null });
    expect(result().observations.map((o)=>o.sourceId)).toEqual(["apple-refurb-fr"]);
    expect(result().sources["samsung-fr"].status).toBe("echec");
  });
  it("une URL Apple d'une autre variante de modèle ne fait pas foi", () => {
    const { result, add } = setup();
    add({ ...row, source: "apple-refurb-fr", id: appleId, config_id: apple+"-128", condition: "reconditionne", seller: "Apple",
      platform: "Apple Store – produits reconditionnés", url: appleUrl.replace("Fixture-128","Fixture-Plus-128"), variant_label: null });
    expect(result().observations.map((o)=>o.sourceId)).toEqual(["samsung-fr"]);
  });
  it("ne collecte aucune observation hors allowlist, même si la source est approuvée dans la fixture", () => {
    const { result, add } = setup();
    add({ ...row, source: "ebay-fr", id: "ebay-fr:fixture" });
    add({ ...row, source: "xiaomi-fr", id: "xiaomi-fr:fixture", config_id: "xiaomi-fixture-128" });
    expect(result().observations.map((o)=>o.sourceId)).toEqual(["samsung-fr"]);
  });
  it("source en échec : aucun constat, même si un ancien prix est actif", () => {
    const e = setup({}, "echec").result();
    expect(e.observations).toHaveLength(0);
    expect(e.sources["samsung-fr"]).toMatchObject({ status: "echec", omissions: { source_non_validee: 1 } });
  });
  it("source absente et source ambiguë (deux exécutions) sont bloquées", () => {
    const { result, db } = setup();
    db.prepare("DELETE FROM import_runs WHERE source='Samsung Shop FR'").run();
    expect(result().sources["samsung-fr"].status).toBe("absent");
    for (let i=0;i<2;i++) db.prepare("INSERT INTO import_runs(source,started_at,finished_at,status) VALUES ('Samsung Shop FR',?,?,'ok')").run(start,collectedEnd);
    expect(result().sources["samsung-fr"].status).toBe("ambigu");
    expect(result().observations).toHaveLength(0);
  });
  it("une source révoquée ou ambiguë dans le registre ne permet aucun constat", () => {
    const { result } = setup();
    expect(result([], sources.map((s)=>s.id === "samsung-fr" ? {...s,reuse:"refusee"} : s)).observations).toHaveLength(0);
    expect(result([], [...sources, source("samsung-fr","Copie")]).sources["samsung-fr"].status).toBe("non_approuvee");
  });
  it.each([
    [{ checked_at: old }, "releve_hors_execution"],
    [{ checked_at: "2026-12-25T05:06:00.000Z" }, "releve_hors_execution"],
    [{ checked_at: checkStart }, "releve_hors_execution"],
    [{ available: 0 }, "stock_ou_disponibilite_non_confirmes"],
    [{ stock: "rupture" }, "stock_ou_disponibilite_non_confirmes"],
    [{ stock: "inconnu" }, "stock_ou_disponibilite_non_confirmes"],
    [{ is_test: 1 }, "stock_ou_disponibilite_non_confirmes"],
    [{ is_demo: 1 }, "stock_ou_disponibilite_non_confirmes"],
    [{ currency: "USD" }, "marche_devise_ou_condition"],
    [{ market: "BE" }, "marche_devise_ou_condition"],
    [{ price_conditions: "reprise" }, "marche_devise_ou_condition"],
    [{ seller: "Autre vendeur" }, "provenance_non_exacte"],
    [{ platform: "eBay" }, "provenance_non_exacte"],
    [{ capacity_status: "prix_de_depart" }, "modele_ou_capacite_non_reference"],
    [{ variant_check: "ecart" }, "variante_non_controlee"],
    [{ variant_check: "non_controlable" }, "variante_non_controlee"],
    [{ variant_check: null }, "variante_non_controlee"],
    [{ variant_checked_at: old }, "variante_non_controlee"],
    [{ variant_checked_at: "2026-12-25T05:06:00.000Z" }, "variante_non_controlee"],
    [{ url: "https://example.test/galaxy-fixture" }, "lien_non_exact_ou_non_autorise"],
    [{ url: url+"?token=DEMO" }, "lien_non_exact_ou_non_autorise"],
    [{ url: "https://www.samsung.com.evil.test/fr/smartphones/galaxy-fixture-128gb-sm-a999bzxaaeub/" }, "lien_non_exact_ou_non_autorise"],
    [{ url: "https://www.samsung.com/fr/smartphones/galaxy-fixture/buy/?modelCode="+sku }, "lien_non_exact_ou_non_autorise"],
    [{ variant_label: "Code SM-OTHER" }, "lien_non_exact_ou_non_autorise"],
    [{ price: -1 }, "montant_frais_ou_variante_invalides"],
    [{ shipping: -1 }, "montant_frais_ou_variante_invalides"],
    [{ mandatory_fees: -1 }, "montant_frais_ou_variante_invalides"],
    [{ price: 10.001 }, "montant_frais_ou_variante_invalides"],
  ] as [Record<string,Value>, string][])("bloque une donnée inexacte %j", (overrides, reason) => {
    const e = setup(overrides).result();
    expect(e.observations).toHaveLength(0);
    expect(e.sources["samsung-fr"].omissions[reason]).toBe(1);
  });
  it("capacité et modèle apparus via une offre pendant la collecte ne sont pas ajoutés", () => {
    const { result, db, baseline } = setup();
    baseline.configs.delete(config);
    expect(result().sources["samsung-fr"].omissions.modele_ou_capacite_non_reference).toBe(1);
    baseline.configs.add(config); baseline.models.delete(model);
    expect(result().observations).toHaveLength(0);
    expect(db.prepare("SELECT COUNT(*) AS n FROM models").get()?.n).toBe(4);
  });
  it("pas d'assimilation 256 Go à l'URL 128 Go, même si les deux variantes existent", () => {
    expect(setup({config_id:model+"-256"}).result().observations).toHaveLength(0);
  });
  it("les prix de départ Google et le stock inconnu Apple neuf sont exclus", () => {
    const { result, add } = setup();
    add({ ...row, id:"google-store-fr:pixel_fixture",source:"google-store-fr",config_id:"google-pixel-fixture-0",
      seller:"Google",platform:"store.google.com/fr",url:"https://store.google.com/fr/product/pixel_fixture?hl=fr",capacity_status:"prix_de_depart",stock:"inconnu" });
    add({ ...row, id:"apple-store-fr:apple-iphone-fixture-128",source:"apple-store-fr",config_id:apple+"-128",
      seller:"Apple",platform:"apple.com/fr",url:"https://www.apple.com/fr/shop/buy-iphone/iphone-fixture",stock:"inconnu" });
    expect(result().observations.map((o)=>o.sourceId)).toEqual(["samsung-fr"]);
  });
  it("une vérification vendeur absente ou en échec bloque un prix même marqué ok", () => {
    const { result, db } = setup();
    db.prepare("UPDATE import_runs SET status='echec' WHERE source='Contrôle des pages vendeurs'").run();
    expect(result().observations).toHaveLength(0);
    expect(result().verificationRun).toBeNull();
  });
  it("un prix très éloigné des constats comparables reste en attente", () => {
    const { result } = setup();
    const prev = { ...result().observations[0], price: 2000, observedAt: old, id:"old@"+old };
    expect(result([prev]).sources["samsung-fr"].omissions.controle_registre_ou_prix_aberrant).toBe(1);
  });
  it("doublon exact : pas de nouvelle écriture ; conflit même ID : arrêt total", () => {
    const { result } = setup();
    const o = result().observations[0];
    const prior = [{ ...o, importedAt: "2026-12-25T05:06:00.000Z", proof:"Ancienne preuve" }];
    expect(result(prior).observations).toEqual([]);
    expect(result(prior).sources["samsung-fr"].duplicates).toBe(1);
    expect(()=>result([{...o,price:o.price+1}])).toThrow("Conflit de constat");
    expect(()=>result([o,o])).toThrow("doublon");
  });
  it("rejette une fenêtre invalide et les URL avec userinfo, fragment, port ou paramètres inconnus", () => {
    const { db, baseline } = setup();
    expect(()=>buildOfficialEvidence(db,baseline,sources,[],end,start)).toThrow("Fenêtre");
    expect(officialUrlAllowed("samsung-fr",url+"#test")).toBe(false);
    expect(officialUrlAllowed("samsung-fr",url+"?ref=test")).toBe(false);
    expect(officialUrlAllowed("samsung-fr",url.replace("https://","https://user@"))).toBe(false);
    expect(officialUrlAllowed("samsung-fr",url.replace(".com/",".com:444/"))).toBe(false);
  });
});

describe("artefact local et manifeste de provenance (Git de fixture)",()=>{
  it("lie les blobs, produit deux fichiers seulement, vérifie le hash et ne touche pas aux entrées",()=>{
    const root=fs.mkdtempSync(path.join(os.tmpdir(),"gp-artifact-test-"));temps.push(root);
    const repo=path.join(root,"repo"), temp=path.join(root,"runner");fs.mkdirSync(path.join(repo,"data/sources"),{recursive:true});fs.mkdirSync(temp);
    const { db, baseline }=setup();
    const names=["releves-prix.json","sources-prix.json","price-history.json","shipping-policies.json","specs.json","editorial-models.json","fr-inventory.json","catalog-proofs.json","brands.json","brand-policy.json","capacites-verifiees.json"];
    for(const n of names)fs.writeFileSync(path.join(repo,"data/sources",n),JSON.stringify(n==="sources-prix.json"?{sources}:n==="releves-prix.json"?{_about:"fixture",observations:[]}:{}));
    const git=(...args:string[])=>execFileSync("git",args,{cwd:repo,encoding:"utf8"}).trim();
    git("init","-q");git("add","data");git("-c","user.name=Fixture","-c","user.email=fixture@example.test","-c","commit.gpgsign=false","commit","-qm","fixture");
    const sha=git("rev-parse","HEAD");
    const res=writeOfficialArtifact(repo,temp,"123","1",sha,db,baseline,start,end);
    expect(fs.readdirSync(res.out).sort()).toEqual(["manifest.json","observations.json"]);
    const data=fs.readFileSync(path.join(res.out,"observations.json"));
    const manifest=JSON.parse(fs.readFileSync(path.join(res.out,"manifest.json"),"utf8"));
    expect(manifest.state).toBe("review_required");expect(manifest.base.commit).toBe(sha);
    expect(manifest.files["observations.json"].sha256).toBe(createHash("sha256").update(data).digest("hex"));
    expect(manifest.history.state).toBe("omitted");expect(JSON.parse(data.toString()).observations).toHaveLength(1);
    expect(git("status","--short")).toBe("");
    expect(()=>writeOfficialArtifact(repo,temp,"123","1",sha,db,baseline,start,end)).toThrow();
    fs.writeFileSync(path.join(repo,"data/sources/releves-prix.json"),"{}");
    expect(()=>writeOfficialArtifact(repo,temp,"124","1",sha,db,baseline,start,end)).toThrow("fichier de référence");
  });
});

import { strictOfficialPageEvidence } from "../scripts/prix/official-artifact";
describe("preuve de stock de la FICHE exacte, non du listing (HTML synthétique)",()=>{
  const native={source:"samsung-fr",id,url,price:432.12,condition:"neuf"};
  const offer={"@type":"Offer",price:"432.12",priceCurrency:"EUR",availability:"https://schema.org/InStock",itemCondition:"https://schema.org/NewCondition",url};
  const page=(p:unknown)=>`<script type="application/ld+json">${JSON.stringify(p)}</script>`;
  const product=(o=offer, code=sku)=>({"@type":"Product",sku:code,offers:o});
  it("accepte uniquement le SKU exact et l'offre comptant EUR InStock",()=>{
    expect(strictOfficialPageEvidence(page(product()),native)).toBe(true);
    expect(strictOfficialPageEvidence(page({"@graph":[product()]}),native)).toBe(true);
  });
  it("rejette une rupture, une offre différente à prix identique et un prix affiché ailleurs",()=>{
    expect(strictOfficialPageEvidence(page(product({...offer,availability:"https://schema.org/OutOfStock"})),native)).toBe(false);
    expect(strictOfficialPageEvidence(page(product(offer,"SM-FIXTURE-DIFFERENT")),native)).toBe(false);
    expect(strictOfficialPageEvidence("128 Go 432,12 € En stock",native)).toBe(false);
  });
  it("prix, devise, URL, état et ambiguïté : aucun faux positif",()=>{
    expect(strictOfficialPageEvidence(page(product({...offer,price:"432.13"})),native)).toBe(false);
    expect(strictOfficialPageEvidence(page(product({...offer,priceCurrency:"USD"})),native)).toBe(false);
    expect(strictOfficialPageEvidence(page(product({...offer,url:url.replace("128gb","256gb")})),native)).toBe(false);
    expect(strictOfficialPageEvidence(page(product({...offer,itemCondition:"https://schema.org/RefurbishedCondition"})),native)).toBe(false);
    expect(strictOfficialPageEvidence(page([product(),product({...offer,availability:"OutOfStock"})]),native)).toBe(false);
  });
  it("Apple reconditionné : le même numéro de pièce et l'état Reconditionné sont nécessaires",()=>{
    const r={source:"apple-refurb-fr",id:appleId,url:appleUrl,price:432.12,condition:"reconditionne"};
    const refurb={...offer,url:appleUrl,itemCondition:"https://schema.org/RefurbishedCondition"};
    expect(strictOfficialPageEvidence(page(product(refurb,"FIX1/A")),r)).toBe(true);
    expect(strictOfficialPageEvidence(page(product({...refurb,itemCondition:"https://schema.org/NewCondition"},"FIX1/A")),r)).toBe(false);
  });
  it("ne compare jamais un AggregateOffer ou des produits reliés dans un texte libre",()=>{
    expect(strictOfficialPageEvidence(page(product({...offer,"@type":"AggregateOffer"})),native)).toBe(false);
    expect(strictOfficialPageEvidence(page({relatedProducts:[product()]}),native)).toBe(false);
  });
});
