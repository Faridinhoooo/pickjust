import {describe, expect, it, vi} from "vitest";
import {openDb} from "../src/lib/db";
import {coverage,currentBestPrices} from "../src/lib/queries";
vi.mock("server-only",()=>({}));
vi.mock("../src/lib/db",async(importOriginal)=>{
  const actual=await importOriginal<typeof import("../src/lib/db")>();
  return {...actual,getDb:()=>fixture};
});
const fixture=openDb(":memory:");
const start=new Date().toISOString();
const recent = new Date(Date.now()-1000).toISOString();
const stale = new Date(Date.now()-4*864e5).toISOString();
fixture.exec("INSERT INTO brands (id,name) VALUES ('samsung','Samsung')");
for(const [id,published,checked] of [["public-recent",true,recent],["hidden-recent",false,recent],["public-stale",true,stale],["public-no-price",true,null]] as const){
  fixture.prepare("INSERT INTO models (id,brand_id,name,release_scope,fr_status,created_at,updated_at) VALUES (?,'samsung',?,'fr','confirme',?,?)").run(id,id,start,start);
  fixture.prepare("INSERT INTO catalog_eligibility (model_id,decision,support_status,reason,decision_4g,reason_4g,publish_until_4g,computed_on) VALUES (?,'non','x','x',?,'x',?,?)").run(id,published?"éligible":"non éligible",published?"2099-12-31":null,start);
  if(checked){
    fixture.prepare("INSERT INTO configs(id,model_id,storage_gb) VALUES(?,?,128)").run(id,id);
    fixture.prepare("INSERT INTO offers(id,config_id,condition,seller,price,url,available,checked_at,source,stock,variant_check,capacity_status) VALUES(?,?,'neuf','Test',200,'https://example.test',1,?,'fixture','en_stock','ok','confirmee')").run(id,id,checked);
  }
}
fixture.prepare("INSERT INTO offers(id,config_id,condition,seller,price,mandatory_fees,shipping,url,available,checked_at,source,stock,variant_check,capacity_status) VALUES('confirmed','public-recent','neuf','Test',220,0,0,'https://example.test/total',1,?,'fixture','en_stock','ok','confirmee')").run(recent);
describe("Compteur public des prix actuels",()=>{
  it("n’inclut ni les modèles non publiés ni les offres périmées",()=>{
    const c=coverage().totals;
    expect(c.models).toBe(4);
    expect(c.published).toBe(3);
    expect(c.priced).toBe(1);
  });
  it("conserve le meilleur prix affiché et le total confirmé quand il est plus élevé",()=>{
    const p=currentBestPrices();
    expect(p['public-recent'].neuf).toMatchObject({amount:200,kind:"hors_frais"});
    expect(p['public-recent'].neufTotal).toMatchObject({amount:220,kind:"total"});
    expect(Object.keys(p)).toEqual(["public-recent"]);
  });
});
