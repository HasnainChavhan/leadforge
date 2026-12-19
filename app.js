"use strict";
const SAMPLE = [
 {company:"Cedar Lab (fictional)",sector:"Technology",location:"Pune",need:"Developer onboarding"},
 {company:"Juniper Learning (fictional)",sector:"Education",location:"Bengaluru",need:"Document discovery"},
 {company:"Northstar Market (fictional)",sector:"Retail",location:"Mumbai",need:"Inventory analytics"},
 {company:"Bayview Academy (fictional)",sector:"Education",location:"Delhi",need:"Scheduling workflows"}
];
const FIELDS=["company","sector","location","need"];
function validateDataset(value) {
 if(!Array.isArray(value)||value.length>1000)throw Error("Use a JSON array with up to 1,000 records.");
 return value.map((row,i)=>{
  if(!row||typeof row!=="object"||Array.isArray(row))throw Error("Record "+(i+1)+" must be an object.");
  return Object.fromEntries(FIELDS.map(key=>{
   const v=row[key];if(typeof v!=="string"||!v.trim()||v.length>250)throw Error("Record "+(i+1)+": "+key+" must be 1–250 characters.");
   return [key,v.trim()]
  }));
 });
}
function search(rows,keyword,sector) {
 const q=keyword.trim().toLowerCase();
 return rows.filter(row=>(sector==="All"||row.sector===sector)&&FIELDS.some(key=>row[key].toLowerCase().includes(q)));
}
function csvCell(value) {
 let s=String(value);
 // Guard spreadsheet formulas even after leading whitespace or control characters.
 if(/^[\s\u0000-\u001f]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
 return '"'+s.replace(/"/g,'""')+'"';
}
function exportCsv(rows) {
 return FIELDS.join(",")+"\r\n"+rows.map(row=>FIELDS.map(key=>csvCell(row[key])).join(",")).join("\r\n")+"\r\n";
}
if(typeof module!=="undefined")module.exports={validateDataset,search,csvCell,exportCsv,SAMPLE};
if(typeof document!=="undefined"){
 const byId=id=>document.getElementById(id);
 let rows=validateDataset(SAMPLE),visible=rows,source="Fictional sample dataset";
 function setSectors(){
  const select=byId("sector");select.replaceChildren();
  ["All",...new Set(rows.map(r=>r.sector))].forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s;select.append(o)})
 }
 function render(){
  visible=search(rows,byId("query").value,byId("sector").value);
  byId("count").textContent=visible.length+" matching organization(s) · "+source;
  const list=byId("results");list.replaceChildren();
  visible.forEach(row=>{const a=document.createElement("article"),h=document.createElement("h2"),p=document.createElement("p"),q=document.createElement("p");h.textContent=row.company;p.textContent=row.sector+" · "+row.location;q.textContent=row.need;a.append(h,p,q);list.append(a)});
  byId("export").disabled=!visible.length
 }
 byId("query").addEventListener("input",render);byId("sector").addEventListener("change",render);
 byId("load").addEventListener("click",()=>{
  try{const input=byId("data").value;if(input.length>300000)throw Error("Dataset is too large.");rows=validateDataset(JSON.parse(input));source="User-supplied organizations (unverified)";setSectors();render();byId("status").textContent="Dataset loaded locally."}
  catch(e){byId("status").textContent=e.message}
 });
 byId("sample").addEventListener("click",()=>{rows=validateDataset(SAMPLE);source="Fictional sample dataset";byId("data").value=JSON.stringify(SAMPLE,null,2);byId("query").value="";setSectors();render();byId("status").textContent="Restored fictional sample."});
 byId("export").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([exportCsv(visible)],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="leadforge-research.csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 byId("data").value=JSON.stringify(SAMPLE,null,2);setSectors();render();
}
