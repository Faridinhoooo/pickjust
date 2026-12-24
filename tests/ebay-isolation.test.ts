import { describe, expect, it } from "vitest";
import { DatabaseSync } from "node:sqlite";
import { isFresh } from "../src/lib/engine";
import { reliableOfferSql, type CatalogPolicy } from "../src/lib/catalog-policy";
const T = new Date("2026-12-23T12:00:00Z");
describe("eBay hors des comparaisons communes", () => {
  it("n'influe pas sur la règle des trois jours des autres vendeurs", () => {
    const o = {available:true, checked_at:"2026-12-21T12:00:00Z"};
    expect(isFresh({...o,source:"manuel"},T)).toBe(true);
    expect(isFresh({...o,source:"ebay-fr",checked_at:T.toISOString()},T)).toBe(false);
  });
  it("la requête des offres fiables sépare eBay, garde exactement le prix indépendant", () => {
    const d = new DatabaseSync(":memory:");
    d.exec("CREATE TABLE offers(id TEXT,source TEXT,platform TEXT,price INTEGER,available INTEGER,is_test INTEGER,is_demo INTEGER,stock TEXT,variant_check TEXT,currency TEXT,price_conditions TEXT,checked_at TEXT,capacity_status TEXT)");
    const add = d.prepare("INSERT INTO offers VALUES(?,?,?,?,1,0,0,'en_stock','ok','EUR',NULL,?,'confirmee')");
    add.run("a","ebay-fr","eBay",100,T.toISOString());
    add.run("b","manuel",null,300,"2026-12-21T12:00:00Z");
    add.run("c","manuel",null,10,"2026-12-19T12:00:00Z");
    const policy:CatalogPolicy = {publishOnlyPriced:false, acceptStartingPrices:false, maxOfferAgeDays:3, publicationFilter:"aucun"};
    expect(d.prepare("SELECT o.id,o.price FROM offers o WHERE "+reliableOfferSql(policy,T)).all()).toEqual([expect.objectContaining({id:"b",price:300})]);
    d.close();
  });
});
