import test from 'node:test';
import assert from 'node:assert/strict';
import {seed,TYPES,ISSUES,makeAsset,makeReport,scoreReport,advance,assetScore,exportReports,today} from '../src/domain/rural.js';
const data=seed();
const input={assetId:'A3',type:'Handpump failure / no water',description:'The handpump has lost pressure',households:'80',impact:'Service interrupted',evidence:['Essential service','No alternative nearby']};
test('fixture contains rural services and correctly linked issue types',()=>{
  for(const a of data.assets)assert.ok(TYPES[a.type]);
  for(const r of data.reports)assert.ok(ISSUES[r.type].includes(data.assets.find(a=>a.id===r.assetId).type));
});
test('report validation rejects wrong type and fractional households',()=>{
  assert.throws(()=>makeReport({...input,type:'Light outage'},data.assets),/valid asset/);
  assert.throws(()=>makeReport({...input,households:'1.5'},data.assets),/estimated households/);
});
test('report score deterministic and monotonic with impact',()=>{
  const r=makeReport(input,data.assets);
  assert.equal(scoreReport(r),86);
  assert.equal(scoreReport({...r,impact:'Routine'}),46);
  assert.equal(scoreReport({...r,households:9999,evidence:['Visible damage','Monsoon exposure','Essential service','No alternative nearby']}),100);
});
test('repair stages require verification evidence before resolution',()=>{
  let r=makeReport(input,data.assets);r=advance(r,'Assigned to water team');r=advance(r,'Repair started');
  assert.throws(()=>advance(r,''),/verification evidence/);
  r=advance(r,'Verified pressure restored');assert.equal(r.status,'Resolved');assert.equal(r.history.length,4);
  assert.throws(()=>advance(r,'Again'),/already/);
});
test('maintenance score responds to critical status and unresolved reports',()=>{
  const a=data.assets[2];assert.ok(assetScore(a,data.reports)>assetScore(a,[]));
  assert.ok(assetScore(a,[])>assetScore({...a,condition:'Good'},[]));
});
test('facility validation',()=>{
  const a=makeAsset({name:'New village pump',type:'Handpump / borewell',village:'Marudham',condition:'Good',age:'3',lastMaintenance:today()});
  assert.equal(a.age,3);assert.throws(()=>makeAsset({...a,age:'-1'}));
});
test('CSV export escapes formulas and quotes',()=>{
  const csv=exportReports({...data,reports:[{...data.reports[0],description:'=HYPERLINK("bad")'}]});
  assert.ok(csv.includes("'=HYPERLINK(\"\"bad\"\")"));
});
