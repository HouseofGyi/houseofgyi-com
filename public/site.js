'use strict';
const $ = (selector,root=document) => root.querySelector(selector);
const icon = name => '<svg aria-hidden="true" class="ico"><use href="#i-'+name+'"/></svg>';
const services = [
  {name:"Open Source Due Diligence & Background Investigations", title:"Due diligence", icon:"investigate",
    question:"Who is behind a supplier’s bid?",
    copy:"Compare the legal name, ownership, and business claims in a proposal with public filings and procurement records. Where a source leaves a question open, identify the document that would resolve it.",
    output:"A vendor profile, a dated list of sources, and specific questions for the procurement team.", brief:0},
  {name:"Digital Forensics & Incident Response", title:"Digital forensics & incident response", icon:"fingerprint",
    question:"What changed, and when?",
    copy:"Compare authorized files and activity logs with published records. Reconstruct events in a common time zone, preserve the originals, and check who had authority to respond.",
    output:"A timeline, an evidence register, and an action list for the next response exercise.", brief:1},
  {name:"Personal Information Correction & Data Broker Opt-Out",title:"Personal data protection",icon:"privacy",
    question:"How can I correct a public listing?",
    copy:"Identify public listings that expose your personal information and document errors. With your permission, plan correction and opt-out requests, then check what the publisher actually changed.",
    output:"A private tracker of listings, request dates, responses, and items that need another review. Each publisher controls its own removal process."},
  {name:"Geospatial Intelligence & Civic Telemetry",title:"Geospatial intelligence",icon:"geo",
    question:"What do the local readings tell us?",
    copy:"Combine public sensor observations with geographic information system (GIS) layers. Check the location, units, and observation time before comparing river readings with conditions at a specific crossing.",
    output:"A map and source notes that identify coverage gaps, observation times, and where to check for updates.",telemetry:true},
  {name:"Threat & Exposure Assessments",title:"Threat & exposure assessments",icon:"radar",
    question:"What can the public learn about our team?",
    copy:"Review what your organization publishes about staff, schedules, and facilities. Assess how separate disclosures fit together and which details need to remain public.",
    output:"A prioritized list of public exposures with source links, suggested changes, and a way to verify each correction."}
];
const menuToggle=$('.menu-toggle'),navigation=$('#navigation'),serviceToggle=$('#services-toggle'),menuList=$('#menu-list');
function setServices(open) {
  serviceToggle.setAttribute('aria-expanded', String(open));
  menuList.hidden=!open;
}
function setNav(open) {
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label', open?'Close menu':'Open menu');
  $('use',menuToggle).setAttribute('href',open?'#i-close':'#i-menu');
  navigation.classList.toggle('expanded',open);
  if (!open) setServices(false);
}
serviceToggle.addEventListener('click',()=>setServices(menuList.hidden));
menuToggle.addEventListener('click',()=>setNav(!navigation.classList.contains('expanded')));
document.addEventListener('keydown',event=>{
  if (event.key!=='Escape' || panel.open) return;
  if (!menuList.hidden) {setServices(false);serviceToggle.focus()}
  else if (navigation.classList.contains('expanded')) {setNav(false);menuToggle.focus()}
});
document.addEventListener('focusin',event=>{
  if(!event.target.closest('.services-menu')) setServices(false);
  if(!event.target.closest('.site-header')) setNav(false);
});
const panel=$('#panel'),body=$('#panel-body');
let trigger=null;
function show(tag,title,html,kind='') {
  if(!panel.open) trigger=document.activeElement;
  panel.className=kind;
  $('#panel-tag').textContent=tag;
  body.innerHTML='<h2 tabindex="-1" id="panel-title">'+title+'</h2>'+html;
  if(!panel.open) panel.showModal();
  $('#panel-title').focus({preventScroll:true});
  panel.scrollTop=0;
}
$('#close').addEventListener('click',()=>panel.close());
panel.addEventListener('click',event=>{
  if (event.target!==panel) return;
  const r=panel.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)panel.close();
});
panel.addEventListener('close',()=>{
  body.replaceChildren();
  if(trigger?.isConnected)trigger.focus({preventScroll:true});
  trigger=null;
});
function servicePage(index) {
  const s=services[index];
  const related=s.telemetry?'<button class="btn outline" data-telemetry>Civic telemetry</button>':
    s.brief!==undefined?'<button class="btn outline" data-brief="'+s.brief+'">View sample brief</button>':'';
  show('Core services',s.name,`
    <div class="service-info"><div class="intro-icon">${icon(s.icon)}<h3>${s.question}</h3></div>
    <p>${s.copy}</p><div class="note"><strong>What you receive</strong><p>${s.output}</p></div></div>
    <div class="actions"><button class="btn navy" data-consult="${index}">Request a consultation</button>${related}</div>`);
}
function graphDetails(i) {
  const node=graphNodes[i], records=caseFiles[0].evidence;
  return `<p class="finding-state ${i===4?'pending':''}">${node.status}</p>
          <h3>${node.title}</h3><p>${node.body}</p>
          <div class="source-mini"><h4>Supporting records</h4>${node.records.map(v=>`<p><strong>${records[v].date}</strong> · ${records[v].source}</p>`).join('')}</div>
          <button class="btn navy" data-brief="0">${icon('file')}Read full brief</button>`;
}
function graphPage(i) {
  if(panel.open&&panel.classList.contains('explorer')){
    const graph=$('.graph',panel);
    graph.innerHTML=graphHTML(i);
    $('.detail',body).innerHTML=graphDetails(i);
    $('.chosen',graph).focus({preventScroll:true});
    return;
  }
  show('Fictional case  /  Vendor Risk Snapshot',caseFiles[0].question,`
    <div class="investigation">
      <div class="visual"><div class="graph" role="group" aria-label="Choose a record from the graph">${graphHTML(i)}</div>
      <div class="key"><span>Documented</span><span>Unverified</span></div></div>
      <div class="detail" aria-live="polite" aria-atomic="true">${graphDetails(i)}</div>
    </div>`,'explorer');
}
function catalog(){
  show('Case library','Sample intelligence briefs',`
    <p>All six cases use fictional records.</p>
    <label class="search-box">${icon('search')}<input id="search" type="search" placeholder="Search topics or records" aria-label="Search sample briefs"></label>
    <div id="results" aria-live="polite"></div>`,'catalog');
  function results(){
    const query=$('#search').value.trim().toLowerCase().split(/\s+/);
    const matches=caseFiles.map((item,i)=>{
      const field=[item.title,item.question,item.form,item.decision,item.service.replaceAll('-',' '),...item.evidence.map(r=>r.source+' '+r.excerpt)].join(' ').toLowerCase();
      if (!query.every(term=>field.includes(term)))return '';
      return `<button class="result" data-brief="${i}"><strong>${item.title}</strong><span>${item.form}</span></button>`;
    }).join('');
    $('#results').innerHTML=matches||'<p class="no-results">No matching briefs. Try “vendor”, “contract”, or “freight”.</p>';
  }
  results();
  $('#search').addEventListener('input',results);
}
function briefPage(i){
  const b=caseFiles[i];
  show('Fictional case  /  '+b.form,b.title,`
    <div class="brief-tools"><button class="link" data-catalog>All briefs</button>
    ${i===0?'<button class="link" data-node="0">View graph</button>':''}
    <button class="link" id="print">${icon('print')}Print brief</button></div>
    <h3>${b.question}</h3><p>${b.decision}</p>
    <h3>Findings</h3>
    ${b.findings.map(f=>`<div class="finding"><h4 class="finding-state ${f.status==='Verified'?'':'pending'}">${f.status}</h4><p>${f.text}</p><span class="reference">Sources ${f.cites.join(', ')}</span></div>`).join('')}
    <h3>Source records</h3><ol class="records">${b.evidence.map(e=>`<li><strong>${e.source}</strong> · ${e.date}<p>${e.excerpt}</p></li>`).join('')}</ol>
    <div class="note"><strong>Next step</strong><p>${b.action}</p></div>`,'brief');
  $('#print').addEventListener('click',()=>window.print());
}
function telemetry() {
  show('Civic telemetry  /  Fort Worth','Public water readings',`
    <p>Follow the West Fork of the Trinity River and check local road crossings. Each source publishes its own observations and update times.</p>
    <div class="station"><div class="station-head">${icon('pulse')}<span>USGS 08048000</span></div>
      <h3>West Fork Trinity River at Fort Worth</h3>
      <p>Check the latest gauge height, streamflow, and observation time at the USGS station.</p>
      <a class="btn gold" href="https://waterdata.usgs.gov/monitoring-location/USGS-08048000/" target="_blank" rel="noopener noreferrer">View USGS readings</a>
    </div>
    <h3>High-water crossings</h3>
    <p>The City of Fort Worth links to its real-time flood warning system under “Know Your Flood Risk.” Use the city’s site for road-level information.</p>
    <a class="link" href="https://www.fortworthtexas.gov/departments/tpw/stormwater/warn" target="_blank" rel="noopener noreferrer">Fort Worth flood warnings</a>
    <p class="fine">These links open official sources in a new tab. The House of Gyi flood dashboard is pending verification.</p>`,'telemetry');
}
function privacy(){
  show('House of Gyi','Privacy and consultation drafts',`
    <p>The consultation form prepares a draft in your browser. Reviewing the draft does not send it to House of Gyi. Closing the form removes the draft from the page.</p>
    <p>The case files are fictional. Search runs locally. This page contains no advertising trackers, file uploads, or live client data.</p>
    <p>When you open a separate contact form, a government website, or another external link, that site handles your visit under its own privacy terms.</p>
    <p>Please leave sensitive details out of an initial request. Confirm the recipient and contact method before sharing records.</p>`);
}
function consultation(index){
  const options=services.map((s,i)=>'<option '+(String(i)===index?'selected':'')+'>'+s.title+'</option>').join('');
  show('Confidential consultation','Request a conversation',`
    <p>Prepare a short introduction. Leave out case details, third-party names, and sensitive records.</p>
    <form method="dialog" id="inquiry" autocomplete="off">
      <div class="fields">
        <label>Your name<input name="name" type="text" required maxlength="80" pattern=".*\\S.*" autocomplete="off"></label>
        <label>Organization (optional)<input name="organization" maxlength="90" autocomplete="off"></label>
        <label>Reply email<input name="email" type="email" required maxlength="150" autocomplete="off"></label>
        <label>Service<select name="service"><option>General inquiry</option>${options}</select></label>
        <label>Preferred contact<select name="channel"><option>Email</option><option>Signal</option><option>PGP-encrypted email</option></select></label>
        <label>Time frame<select name="timing"><option>Flexible</option><option>This week</option><option>Within a month</option><option>Planning ahead</option></select></label>
      </div>
      <p class="fine">Signal and PGP are preferences for follow-up. Confirm availability and identity before sharing any sensitive information.</p>
      <div class="privacy-line">${icon('lock')}<span>Your draft stays in this window. Reviewing it sends nothing.</span></div>
      <button class="btn navy" type="submit">Review draft</button>
    </form>
    <div id="review" hidden>
      <dl class="review-data"></dl>
      <p>Your draft is local. The separate House of Gyi contact form accepts a name, email, and topic. You choose whether to submit it there.</p>
      <div class="actions"><a id="send-page" class="btn navy" target="_blank" rel="noopener noreferrer">Open contact form</a><button class="btn outline" id="edit">Edit draft</button></div>
    </div>`,'consult');
  const form=$('#inquiry'),review=$('#review'),headline=$('#panel-title');
  function switchMode(reviewing){
    form.hidden=reviewing;
    review.hidden=!reviewing;
    headline.textContent=reviewing?'Review your draft':'Request a conversation';
    headline.nextElementSibling.hidden=reviewing;
    headline.focus({preventScroll:true});
    panel.scrollTop=0;
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const dl=$('.review-data'),fields=new FormData(form);
    dl.replaceChildren();
    for(const [key,label] of Object.entries({name:'Name',organization:'Organization',email:'Email',service:'Service',channel:'Preferred contact',timing:'Time frame'})){
      const term=document.createElement('dt'),value=document.createElement('dd');
      term.textContent=label;value.textContent=fields.get(key).trim()||'—';dl.append(term,value);
    }
    const topic=['general','due-diligence','digital-forensics','privacy','general','general'][form.elements.service.selectedIndex];
    $('#send-page').href='https://house-of-gyi.houseofgyi.chatgpt.site/contact?topic='+topic;
    switchMode(true);
  });
  $('#edit').addEventListener('click',()=>switchMode(false));
}
document.addEventListener('click',event=>{
  const target=event.target.closest('button,a');
  if(!event.target.closest('.services-menu')) setServices(false);
  if(!event.target.closest('.site-header'))setNav(false);
  if(!target||target===serviceToggle||target===menuToggle)return;
  if(target.closest('.site-header')){
    if(getComputedStyle(menuToggle).display!=='none')menuToggle.focus({preventScroll:true});
    else if(target.closest('#menu-list'))serviceToggle.focus({preventScroll:true});
    setNav(false);
  }
  const d=target.dataset;
  if('node'in d)graphPage(+d.node);
  else if('service'in d)servicePage(+d.service);
  else if('consult'in d)consultation(d.consult);
  else if('brief'in d)briefPage(+d.brief);
  else if('catalog'in d)catalog();
  else if('telemetry'in d)telemetry();
  else if('privacy'in d)privacy();
});
