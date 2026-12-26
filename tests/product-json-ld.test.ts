import { describe, expect, it } from "vitest";
import { productJsonLd } from "../src/lib/product-json-ld";
import { OFFER_MAX_AGE_DAYS, type OfferLite } from "../src/lib/engine";

const model = { id: "phone-test", name: "Phone Test", brand_name: "Test" };
const today = new Date("2026-12-26T09:30:00Z");
const base = "https://guidephone.fr/";
type Row = OfferLite & { config_id: string; market?: string };
const offer = (patch: Partial<Row> = {}): Row => ({
  id: "current", config_id: "phone-test-128", condition: "neuf", seller: "Vendeur test",
  platform: null, price: 250, mandatory_fees: 2, shipping: 3, available: true,
  checked_at: "2026-12-25T09:30:00Z", url: "https://example.test/phone-test",
  grade: null, battery_note: null, warranty: null, returns_policy: null,
  source: "fixture", stock: "en_stock", shipping_status: "payante", capacity_status: "confirmee", variant_check: "ok",
  currency: "EUR", price_conditions: null, market: "FR", is_demo: false, ...patch,
});
const config = (...offers: Row[]) => ({ id: "phone-test-128", storage_gb: 128, offers });
const schema = (...offers: Row[]) => productJsonLd(model, null, config(...offers), offers[0], today, base);

describe("JSON-LD fiche produit : offre actuelle et réellement visible", () => {
  it("renvoie une offre complète, au montant affiché frais inclus, pour la capacité exacte", () => {
    const data = schema(offer());
    expect(data).toMatchObject({
      "@type": "Product", name: "Phone Test 128 Go", brand: {name: "Test"},
      url: "https://guidephone.fr/telephone/phone-test?go=128",
      offers: { "@type":"Offer", price:255, priceCurrency:"EUR", url:"https://example.test/phone-test",
        availability:"https://schema.org/InStock", itemCondition:"https://schema.org/NewCondition", seller:{name:"Vendeur test"} },
    });
    expect(data).not.toHaveProperty("review");
    expect(data).not.toHaveProperty("aggregateRating");
    expect(data).not.toHaveProperty("image");
  });
  it("conserve l'image existante et le libellé de capacité en To", () => {
    const o=offer();
    expect(productJsonLd(model, "https://example.test/img.jpg", { ...config(o), storage_gb:1024 }, o, today, base))
      .toMatchObject({name:"Phone Test 1 To", image:"https://example.test/img.jpg"});
  });
  it("ne balise aucun Product pour une fiche sans offre, sans capacité ou avec prix de départ", () => {
    const o=offer();
    expect(schema()).toBeNull();
    expect(productJsonLd(model, null, undefined, o, today, base)).toBeNull();
    expect(productJsonLd(model, null, { ...config(o), storage_gb:0 }, o, today, base)).toBeNull();
    expect(schema(offer({capacity_status:"prix_de_depart"}))).toBeNull();
  });
  it("ne reclasse pas les offres : balise seulement l'offre principale passée par la fiche", () => {
    const a=offer({id:"a", price:195, shipping:20}), b=offer({id:"b", price:200, shipping:0, shipping_status:"gratuite_annoncee"});
    const c=offer({id:"c", config_id:"phone-test-256", price:99});
    const d=offer({id:"d", condition:"reconditionne", price:180});
    expect(schema(a,b,c)?.offers.price).toBe(217);
    expect(productJsonLd(model,null,config(a,b,c,d),b,today,base,"neuf")?.offers.price).toBe(202);
    expect(productJsonLd(model,null,config(a,b,c,d),d,today,base,"reconditionne")?.url).toContain("go=128&etat=reconditionne");
    expect(productJsonLd(model,null,config(a,b,c),b,today,base,"reconditionne")).toBeNull();
    expect(productJsonLd(model,null,config(a,b,c),d,today,base)).toBeNull();
    expect(schema(c,a,b)).toBeNull();
  });
  it("respecte la limite de fraîcheur et rejette dates invalides ou futures", () => {
    const limit = today.getTime() - OFFER_MAX_AGE_DAYS * 864e5;
    expect(schema(offer({checked_at:new Date(limit).toISOString()}))).not.toBeNull();
    expect(schema(offer({checked_at:new Date(limit-1).toISOString()}))).toBeNull();
    expect(schema(offer({checked_at:"2026-12-01T00:00:00Z"}))).toBeNull();
    expect(schema(offer({checked_at:"incorrecte"}))).toBeNull();
    expect(schema(offer({checked_at:new Date(today.getTime()+1).toISOString()}))).toBeNull();
  });
  it.each([
    {available:false},{stock:"rupture"},{stock:"inconnu"},{stock:undefined},
    {variant_check:"ecart"},{variant_check:null},{capacity_status:undefined},
    {shipping:null},{shipping_status:"inconnue"},{shipping_status:undefined},{shipping_status:"gratuite_annoncee"},{shipping:0},{mandatory_fees:null},{price_conditions:"avec reprise"},{currency:"USD"},
    {currency:undefined},{market:"BE"},{is_demo:true},{condition:"occasion"},
    {source:"ebay-fr"},{url:"https://www.ebay.fr/itm/123"},{url:"not-a-url"},
    {price:0},{price:NaN},{shipping:-1},{mandatory_fees:-1},{seller:" "},
  ] as Partial<Row>[])("rejette toute offre non admissible : %j", (patch) => {
    expect(schema(offer(patch))).toBeNull();
  });
  it("ne remplace jamais une offre principale non admissible par une autre offre plus chère", () => {
    expect(schema(offer({price:199, stock:"inconnu"}),offer({price:250}))).toBeNull();
    expect(schema(offer({price:199, variant_check:null}),offer({price:250}))).toBeNull();
    expect(schema(offer({price:199, shipping_status:"inconnue"}),offer({price:250}))).toBeNull();
    expect(schema(offer({price:10,shipping:null}),offer({price:250}))).toBeNull();
  });
});
