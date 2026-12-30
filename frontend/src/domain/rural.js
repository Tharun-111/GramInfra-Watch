export const VILLAGES = ['Marudham', 'Thendral', 'Semmozhi', 'Pooncholai'];
export const TYPES = {
  'Village road': 'Panchayat works', 'Culvert / causeway': 'Panchayat works',
  'Handpump / borewell': 'Drinking water team', 'Overhead water tank': 'Drinking water team',
  'Irrigation canal': 'Water users association', 'Village streetlight': 'Rural electrical team',
  'Anganwadi / school': 'Education team', 'Primary health centre': 'Health team',
  'Community toilet': 'Sanitation team'
};
export const ISSUES = {
  'Road erosion / pothole': ['Village road'], 'Blocked culvert / flooding': ['Culvert / causeway'],
  'Handpump failure / no water': ['Handpump / borewell'], 'Tank leak / low supply': ['Overhead water tank'],
  'Canal blockage / breach': ['Irrigation canal'], 'Light outage': ['Village streetlight'],
  'Damaged roof / classroom': ['Anganwadi / school'], 'PHC access disruption': ['Primary health centre'],
  'Toilet water / drainage': ['Community toilet']
};
export const CONDITIONS = ['Good', 'Moderate', 'Critical'];
export const IMPACT = ['Routine', 'Service reduced', 'Service interrupted'];
export const STATUS = ['Open', 'Assigned', 'In progress', 'Resolved'];
export const EVIDENCE = ['Visible damage', 'Monsoon exposure', 'Essential service', 'No alternative nearby'];
export const uid = () => globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + '-' + Math.random().toString(36).slice(2);
export const today = () => new Date().toISOString().slice(0,10);
const dayShift = n => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const rows = [
  ['Village link road', 'Village road', 0, 'Critical', 15, 190, 23, 32],
  ['School approach culvert', 'Culvert / causeway', 0, 'Moderate', 9, 110, 33, 45],
  ['East hamlet handpump', 'Handpump / borewell', 1, 'Critical', 12, 240, 63, 23],
  ['Community water tank', 'Overhead water tank', 1, 'Good', 5, 83, 77, 35],
  ['South field irrigation channel', 'Irrigation canal', 2, 'Moderate', 8, 160, 27, 77],
  ['Bus stop solar light', 'Village streetlight', 2, 'Good', 2, 38, 41, 65],
  ['Village anganwadi', 'Anganwadi / school', 3, 'Moderate', 16, 120, 73, 70],
  ['Rural primary health centre', 'Primary health centre', 3, 'Good', 6, 90, 86, 77],
  ['Market community toilet', 'Community toilet', 3, 'Good', 3, 45, 61, 80]
];
export function seed() {
  const assets = rows.map(([name,type,v,condition,age,days,x,y],i)=>({id:'A'+(i+1),name,type,village:VILLAGES[v],condition,age,lastMaintenance:dayShift(-days),x,y}));
  const reports = [
    ['R1','A1','Road erosion / pothole','Monsoon runoff has damaged the school approach road.',140,'Service interrupted',['Visible damage','Monsoon exposure','Essential service'],'Open'],
    ['R2','A3','Handpump failure / no water','Handpump has lost pressure; nearby households rely on it.',65,'Service interrupted',['Essential service','No alternative nearby'],'Assigned'],
    ['R3','A5','Canal blockage / breach','Silt and crop waste are slowing irrigation delivery.',24,'Service reduced',['Visible damage','Monsoon exposure'],'In progress'],
    ['R4','A7','Damaged roof / classroom','Roof seepage reported; a temporary room is available.',18,'Service reduced',['Visible damage'],'Open']
  ].map(([id,assetId,type,description,households,impact,evidence,status])=>({id,assetId,type,description,households,impact,evidence,status,createdAt:dayShift(-2),history:[{status,date:dayShift(-2),note:'Fictional demo report'}]}));
  return {assets,reports};
}
export function scoreReport(report) {
  const base = {Routine:10,'Service reduced':30,'Service interrupted':50}[report.impact] || 0;
  return Math.min(100, base + Math.min(25, Math.ceil(report.households / 10)*2)
    + report.evidence.reduce((s,e)=>s+({'Visible damage':5,'Monsoon exposure':5,'Essential service':10,'No alternative nearby':10}[e]||0),0));
}
export function grade(score) { return score >= 75 ? 'Urgent' : score >= 45 ? 'High' : score >= 25 ? 'Medium' : 'Routine'; }
export function assetScore(asset, reports=[], date=today()) {
  const condition = {Good:0,Moderate:30,Critical:55}[asset.condition] ?? 0;
  const days=Math.max(0,(Date.parse(date)-Date.parse(asset.lastMaintenance))/86400000 || 0);
  return Math.min(100,condition + Math.min(20, Math.floor(days/30)*3) + Math.min(12,asset.age) +
    Math.min(20,reports.filter(r=>r.assetId===asset.id && r.status!=='Resolved').length*10));
}
export function makeReport(input, assets) {
  const asset = assets.find(a=>a.id===input.assetId);
  if (!asset || !ISSUES[input.type]?.includes(asset.type)) throw Error('Choose a valid asset and issue category.');
  const description=String(input.description||'').trim(), households=Number(input.households);
  if(description.length<10 || description.length>500) throw Error('Enter a 10–500 character observation.');
  if(!Number.isInteger(households)|| households<0 || households>10000 || input.households==='') throw Error('Enter estimated households from 0–10,000.');
  if(!IMPACT.includes(input.impact)) throw Error('Select an impact level.');
  const evidence=[...new Set(input.evidence||[])];
  if(evidence.some(e=>!EVIDENCE.includes(e))) throw Error('Invalid evidence.');
  return {id:uid(),assetId:asset.id,type:input.type,description,households,impact:input.impact,evidence,status:'Open',createdAt:today(),history:[{status:'Open',date:today(),note:'Report created'}]};
}
export function advance(report,note) {
  const next=STATUS[STATUS.indexOf(report.status)+1];
  if(!next) throw Error('Report has already been resolved.');
  if(next==='Resolved' && String(note||'').trim().length<8) throw Error('Record at least 8 characters of verification evidence before resolving.');
  return {...report,status:next,history:[...report.history,{status:next,date:today(),note:String(note||'').trim()||'Moved to next stage'}]};
}
export function makeAsset(input) {
  const name=String(input.name||'').trim(), age=Number(input.age);
  if(name.length<3||name.length>80||!Object.hasOwn(TYPES,input.type)||!VILLAGES.includes(input.village)||!CONDITIONS.includes(input.condition))throw Error('Complete valid asset details.');
  if(input.age===''||!Number.isInteger(age)||age<0||age>200||!/^\d{4}-\d{2}-\d{2}$/.test(input.lastMaintenance)||!Number.isFinite(Date.parse(input.lastMaintenance))||input.lastMaintenance>today()) throw Error('Enter a valid age and past maintenance date.');
  // Schematic placement only; this is not a GPS map.
  const i=VILLAGES.indexOf(input.village);
  return {id:uid(),name,type:input.type,village:input.village,condition:input.condition,age,lastMaintenance:input.lastMaintenance,x:[24,70,32,77][i],y:[38,29,72,73][i]};
}
const cell = value => '"'+String(value??'').replace(/^[\s]*[=+\-@]/,m=>"'"+m).replaceAll('"','""')+'"';
export function exportReports(data) {
  return [['ID','Village','Asset','Issue','Estimated households','Impact','Priority score','Responsible team','Status','Observation'],...data.reports.map(r=> {
    const a=data.assets.find(a=>a.id===r.assetId);
    return [r.id,a?.village,a?.name,r.type,r.households,r.impact,scoreReport(r),TYPES[a?.type],r.status,r.description];
  })].map(row=>row.map(cell).join(',')).join('\r\n');
}
