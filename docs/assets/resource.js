(function(){
  const resources={
    "erp-readiness-checklist":{title:"ERP Readiness Checklist",description:"A structured starting point to assess whether your organisation is prepared to begin an ERP initiative.",file:"resources/erp-readiness-checklist.md",category:"01 · PREPARE",interest:"ERP readiness"},
    "vendor-evaluation-scorecard":{title:"ERP Vendor Evaluation Scorecard",description:"A consistent framework for comparing shortlisted ERP solutions against your organisation's needs.",file:"resources/vendor-evaluation-scorecard.md",category:"02 · EVALUATE",interest:"ERP vendor evaluation"},
    "erp-rfp-question-bank":{title:"ERP RFP Question Bank",description:"A practical question bank to help structure requirements and vendor responses.",file:"resources/erp-rfp-question-bank.md",category:"03 · DEFINE",interest:"ERP requirements and RFP"},
    "implementation-risk-register":{title:"ERP Implementation Risk Register",description:"Identify common implementation risks, assign accountability and make mitigation visible.",file:"resources/implementation-risk-register.md",category:"04 · CONTROL",interest:"ERP implementation assurance"},
    "erp-cost-calculator-guide":{title:"ERP Total Cost of Ownership Guide",description:"Build a realistic multi-year cost view and make assumptions explicit.",file:"resources/erp-cost-calculator-guide.md",category:"05 · INVEST",interest:"ERP cost and business case"},
    "erp-ai-prompt-library":{title:"AI Prompt Library for ERP Decisions",description:"Use AI to support ERP discovery and analysis, with human validation of material outputs.",file:"resources/erp-ai-prompt-library.md",category:"06 · ANALYSE",interest:"AI-enabled ERP decision support"},
    "erp-readiness-before-vendor-demos":{title:"Before You Invite ERP Vendors: 10 Readiness Questions",description:"A short field guide to the questions worth resolving before vendor conversations begin.",file:"articles/erp-readiness-before-vendor-demos.md",category:"FIELD GUIDE · 01",interest:"ERP readiness"},
    "why-erp-vendor-demos-need-scenarios":{title:"ERP Vendor Demonstrations: Test Real Scenarios",description:"Make ERP demonstrations more useful by grounding them in real business workflows.",file:"articles/why-erp-vendor-demos-need-scenarios.md",category:"FIELD GUIDE · 02",interest:"ERP vendor evaluation"}
  };
  const slug=new URLSearchParams(location.search).get("tool")||"";
  const item=resources[slug];
  const title=document.getElementById("resource-title");
  const desc=document.getElementById("resource-description");
  const content=document.getElementById("resource-content");
  if(!item){document.title="Resource not found | ERPSimpl";title.textContent="We couldn't find that resource.";desc.textContent="Return to the toolkit and choose one of the available resources.";content.innerHTML='<p class="error">This resource link may be outdated. <a href="./">Return to the open toolkit</a>.</p>';return;}
  document.title=item.title+" | ERPSimpl Open ERP Decision Toolkit";
  document.querySelector('meta[name="description"]').setAttribute("content",item.description);
  title.textContent=item.title;desc.textContent=item.description;document.getElementById("resource-kicker").textContent=item.category;
  const encoded=encodeURIComponent(slug);
  const lead="https://erpsimpl.in/?source=github-toolkit&resource="+encoded+"&interest="+encodeURIComponent(item.interest)+"#contact";
  ["resource-cta-top","aside-cta","resource-cta-bottom"].forEach(id=>document.getElementById(id).href=lead);
  document.getElementById("download-link").href=item.file;
  document.getElementById("aside-download").href=item.file;
  fetch(item.file).then(r=>{if(!r.ok)throw new Error("Resource file could not be loaded.");return r.text();}).then(md=>{
    if(window.marked&&window.marked.parse){content.innerHTML=window.marked.parse(md,{gfm:true,breaks:false});}
    else{content.textContent=md;content.classList.add("loading");}
  }).catch(err=>{content.innerHTML='<p class="error">'+err.message+' <a href="'+item.file+'">Open the original file</a>.</p>';});
})();