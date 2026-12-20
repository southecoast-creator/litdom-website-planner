/* Litdom Website Planning Worksheet — vanilla JavaScript */
(() => {
  'use strict';
  const STORAGE_KEY = 'litdomWebsitePlanner.v1';
  const EMAIL_ENDPOINT = ''; // Add your deployed Google Apps Script /exec URL here.
  const steps = [
    { title: 'Business and brand foundation', intro: 'Start with the organisation behind the website. You do not need a perfect brand or a registered business to answer these questions.' },
    { title: 'Target audience and customer needs', intro: 'A useful website speaks to real people. Think about the people you want to reach and what they need help doing.' },
    { title: 'Website purpose and objectives', intro: 'Decide what the website should achieve. Your website does not need to do everything at once.' },
    { title: 'Website pages, content and structure', intro: 'Map the information visitors will need and the pages that will help them find it.' },
    { title: 'Visual identity, functionality and technical requirements', intro: 'Choose a visual direction and identify the practical features and technical foundations your website will need.' }
  ];
  const questions = [
    [
      {id:'brandName',label:'What is the name of your business, organisation or project?',type:'text',required:true,placeholder:'e.g. The Green Corner',hint:'If you have not chosen a name yet, use a working name.',full:true},
      {id:'brandStatus',label:'Where are you in your journey?',type:'radio',required:true,options:['I am exploring an idea','I am preparing to launch','I already operate and need my first website','I am refreshing an existing brand'],full:true},
      {id:'businessType',label:'What best describes what you do?',type:'select',required:true,options:['Retail or online shop','Professional service','Creative or portfolio-based business','Education, training or coaching','Publisher, author or media brand','Community or nonprofit organisation','Hospitality, food or lifestyle','Technology or digital products','Personal brand','Other / still deciding']},
      {id:'businessTypeOther',label:'Tell us a little more about your business type.',type:'text',placeholder:'Describe your idea or industry',showIf:{field:'businessType',equals:'Other / still deciding'}},
      {id:'offer',label:'What will you offer?',type:'textarea',required:true,placeholder:'Describe your products, services, content or cause in a few sentences.',hint:'Be specific. For example: handmade skincare, bookkeeping services, fiction books or career mentoring.',full:true},
      {id:'brandDescription',label:'How would you describe your brand in a few words?',type:'text',placeholder:'e.g. Thoughtful, practical and welcoming',hint:'Choose words that describe the experience and impression you want to create.',full:true},
      {id:'brandDifferentiator',label:'What makes your offer or approach different?',type:'textarea',placeholder:'What do you do particularly well? What perspective, experience or value do you bring?',full:true},
      {id:'brandStage',label:'Do you already have brand assets?',type:'checkbox',options:['Logo','Brand colours','Fonts or typography choices','Brand guidelines','Product or service photographs','None yet'],hint:'Select everything you already have.'}
    ],
    [
      {id:'audience',label:'Who do you most want to reach?',type:'textarea',required:true,placeholder:'Describe the people you want to serve. Think about their situation, interests, work or stage of life.',hint:'Avoid trying to target everybody. A useful starting audience is specific.',full:true},
      {id:'audienceKnowledge',label:'How familiar are you with this audience?',type:'radio',required:true,options:['I know them well through experience or research','I have some understanding','I am still learning about them'],full:true},
      {id:'audienceNeeds',label:'What are they trying to achieve?',type:'checkbox',required:true,options:['Learn something or find reliable information','Compare options before making a decision','Buy a product','Book or enquire about a service','Solve a particular problem','Be entertained or inspired','Join a community or support a cause','Read stories, articles or publications','Other'],hint:'Choose the needs your website should help address.',full:true},
      {id:'audiencePain',label:'What questions, frustrations or obstacles might they have?',type:'textarea',required:true,placeholder:'What might confuse them, slow them down or make them hesitate?',full:true},
      {id:'audienceTrust',label:'What would help them trust your website?',type:'checkbox',options:['Clear pricing and offer details','Testimonials or reviews','Examples of previous work','Credentials or qualifications','Helpful articles and resources','Transparent contact information','Secure payment and privacy information','A clear explanation of the process','Other'],full:true},
      {id:'audienceLanguage',label:'What tone or language will feel natural to them?',type:'radio',options:['Friendly and conversational','Professional and formal','Simple and instructional','Creative and expressive','A mix, depending on the page'],full:true}
    ],
    [
      {id:'primaryGoal',label:'What is the most important job of your website?',type:'radio',required:true,options:['Generate enquiries or leads','Sell products or digital downloads','Book appointments or consultations','Showcase my work or portfolio','Publish articles, books or educational content','Build a community or membership','Explain an organisation and its work','A combination of these'],full:true},
      {id:'secondaryGoals',label:'What else should the website help you achieve?',type:'checkbox',options:['Build brand awareness','Grow an email list','Answer common questions','Share updates or announcements','Provide customer support','Recruit or attract partners','Build credibility and trust','Encourage repeat visits or purchases','None for now'],full:true},
      {id:'mainAction',label:'What is the one action you most want visitors to take?',type:'select',required:true,options:['Make a purchase','Request a quote or consultation','Book an appointment','Subscribe to an email list','Contact me','View my portfolio or work','Read or explore content','Donate or volunteer','Register for an event or programme','Other']},
      {id:'mainActionOther',label:'Describe the main action you have in mind.',type:'text',placeholder:'e.g. Apply for the mentorship programme',showIf:{field:'mainAction',equals:'Other'}},
      {id:'successMeasure',label:'How will you know the website is working?',type:'checkbox',options:['More qualified enquiries','Completed sales','Bookings or registrations','Email subscribers','Readers or content engagement','Downloads or resource use','Donations or volunteer sign-ups','A clearer, more credible online presence','Other'],hint:'Choose measures that relate to your goals.',full:true},
      {id:'launchTiming',label:'When would you ideally like the website to launch?',type:'radio',options:['As soon as the plan is ready','Within 1 month','Within 2–3 months','Within 4–6 months','More than 6 months from now','No fixed date yet'],full:true}
    ],
    [
      {id:'pages',label:'Which pages do you think your website needs?',type:'checkbox',required:true,options:['Home','About','Products or services','Individual product or service details','Shop or catalogue','Blog, articles or resources','Portfolio or projects','Testimonials or reviews','Contact','FAQ / Help','Pricing','Booking or appointments','Events','Community or membership','Policies (privacy, terms, returns)','Other / not sure'],hint:'Select the pages you expect to need. You can refine the list later.',full:true},
      {id:'pageOther',label:'What other page or section should be included?',type:'textarea',placeholder:'Add any pages not listed above.',showIf:{field:'pages',includes:'Other / not sure'},full:true},
      {id:'homepageContent',label:'What should visitors understand immediately on your homepage?',type:'textarea',required:true,placeholder:'What do you offer, who is it for and what should visitors do next?',full:true},
      {id:'contentReady',label:'How much of your website content is ready?',type:'radio',required:true,options:['Most content is ready','I have some content and need to create the rest','I have ideas but no finished content','I need help deciding what content to create'],full:true},
      {id:'contentTypes',label:'What content will your website need?',type:'checkbox',options:['Written copy and page descriptions','Product or service descriptions','Professional photographs','Illustrations or graphics','Videos','Blog posts or articles','Customer stories or testimonials','Downloadable documents or resources','Audio or podcasts','Other'],full:true},
      {id:'siteStructure',label:'How should visitors move through your website?',type:'textarea',placeholder:'For example: Home → Services → Service details → Enquiry form. Describe any important visitor journey.',hint:'You do not need a technical sitemap. Just describe the path you imagine.',full:true}
    ],
    [
      {id:'visualDirection',label:'Which visual direction feels closest to your brand?',type:'radio',required:true,options:['Minimal and clean','Elegant and editorial','Warm and approachable','Bold and energetic','Playful and expressive','Natural and organic','Corporate and structured','I need to explore options'],full:true},
      {id:'colours',label:'Do you have preferred colours?',type:'text',placeholder:'e.g. Deep green, warm cream and muted gold',hint:'If you have no preference yet, write “Not decided”.'},
      {id:'visualReferences',label:'Are there websites or brands whose visual style you admire?',type:'textarea',placeholder:'Add names or URLs and explain what you like about them.',full:true},
      {id:'mustHaveFeatures',label:'Which features might your website need?',type:'checkbox',options:['Contact or enquiry form','Online payments / checkout','Product catalogue or shop','Appointment booking','Email newsletter sign-up','Search function','Blog or publishing system','Customer accounts or member area','Live chat or messaging link','File downloads','Video or audio player','Multilingual content','Maps or location information','Social media integration','Analytics and performance tracking','Other / not sure'],full:true},
      {id:'sellingOnline',label:'Will visitors need to pay for something directly on your website?',type:'radio',options:['Yes, sell physical products','Yes, sell digital products or downloads','Yes, accept service payments or deposits','No, visitors will contact me to arrange payment','Not sure yet'],showIf:{field:'primaryGoal',equals:'Sell products or digital downloads'},full:true},
      {id:'platform',label:'Do you have a preferred website platform?',type:'radio',options:['WordPress','Shopify','Wix','Squarespace','Webflow','Blogger','Custom HTML, CSS and JavaScript','I need help choosing','Other'],full:true},
      {id:'domain',label:'Do you already have a domain name?',type:'radio',options:['Yes, I own a domain','I have chosen one but have not purchased it','No, I need to choose one','Not sure what a domain is'],full:true},
      {id:'hosting',label:'Do you have website hosting arranged?',type:'radio',options:['Yes','No','I am using a platform that includes hosting','I do not understand hosting yet'],full:true},
      {id:'budget',label:'What is your approximate website setup budget?',type:'radio',options:['I need a free or near-free starting point','Under $100 (or local equivalent)','$100–$500','$500–$1,500','Above $1,500','I have not set a budget yet','Prefer not to say'],hint:'This is for planning, not a commitment. Include design, domain, hosting and essential tools when estimating.',full:true},
      {id:'maintenance',label:'Who will update and maintain the website?',type:'radio',options:['I will manage it myself','A team member will manage it','I plan to hire someone','Shared responsibility','Not decided yet'],full:true},
      {id:'accessibility',label:'Are there any accessibility or usability needs to plan for?',type:'checkbox',options:['Strong colour contrast and readable text','Keyboard-friendly navigation','Captions or transcripts for media','Simple language and clear instructions','Support for multiple languages','Fast loading on slower connections','No specific requirements identified yet'],full:true},
      {id:'extraNotes',label:'Anything else a website designer or developer should know?',type:'textarea',placeholder:'Mention constraints, integrations, launch dependencies or ideas you do not want to lose.',full:true}
    ]
  ];

  const state = { currentStep:0, answers:{}, generatedAt:null };
  const $ = (id) => document.getElementById(id);
  const stepContent = $('step-content');
  const formAlert = $('form-alert');
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isVisible = q => {
    if (!q.showIf) return true;
    const value = state.answers[q.showIf.field];
    return q.showIf.equals !== undefined ? value === q.showIf.equals : Array.isArray(value) && value.includes(q.showIf.includes);
  };
  const visibleQuestions = index => questions[index].filter(isVisible);
  function loadState(){
    try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); if(saved && saved.answers && typeof saved.answers === 'object') state.answers = saved.answers; }
    catch(e){ console.warn('Could not load saved worksheet data.',e); }
  }
  function saveState(){
    try { localStorage.setItem(STORAGE_KEY,JSON.stringify({answers:state.answers,updatedAt:new Date().toISOString()})); $('save-note').textContent='Saved automatically'; }
    catch(e){ $('save-note').textContent='Autosave unavailable in this browser'; console.warn('Autosave failed.',e); }
  }
  function fieldHTML(q){
    const value = state.answers[q.id]; const required = q.required ? '<span class="required">Required</span>' : '';
    const hint = q.hint ? `<p class="hint" id="hint-${q.id}">${escapeHTML(q.hint)}</p>` : '';
    const common = `id="field-${q.id}" name="${q.id}" ${q.required?'required':''} ${q.hint?`aria-describedby="hint-${q.id}"`:''}`;
    let control='';
    if(q.type==='text') control=`<input type="text" ${common} value="${escapeHTML(value||'')}" placeholder="${escapeHTML(q.placeholder||'')}" maxlength="500">`;
    if(q.type==='url') control=`<input type="url" ${common} value="${escapeHTML(value||'')}" placeholder="${escapeHTML(q.placeholder||'https://example.com')}" maxlength="500">`;
    if(q.type==='textarea') control=`<textarea ${common} placeholder="${escapeHTML(q.placeholder||'')}" rows="3" maxlength="3000">${escapeHTML(value||'')}</textarea>`;
    if(q.type==='select') control=`<select ${common}><option value="">Choose an option</option>${q.options.map(o=>`<option value="${escapeHTML(o)}" ${value===o?'selected':''}>${escapeHTML(o)}</option>`).join('')}</select>`;
    if(q.type==='radio'||q.type==='checkbox'){
      const selected = q.type==='checkbox'?(Array.isArray(value)?value:[]):[value];
      control=`<div class="choice-grid ${q.options.length>=8?'cols-3':''}" role="${q.type==='radio'?'radiogroup':'group'}" aria-label="${escapeHTML(q.label)}">${q.options.map((o,i)=>`<label class="choice"><input type="${q.type}" name="${q.id}" value="${escapeHTML(o)}" ${selected.includes(o)?'checked':''} ${q.required&&q.type==='radio'&&i===0?'':' '}><span>${escapeHTML(o)}</span></label>`).join('')}</div>`;
    }
    return `<div class="field ${q.full?'full':''}" data-field="${q.id}"><label ${q.type==='radio'||q.type==='checkbox'?'':`for="field-${q.id}"`}>${escapeHTML(q.label)} ${required}</label>${hint}${control}</div>`;
  }
  function renderStep(){
    const index=state.currentStep, step=steps[index];
    $('step-count').textContent=`STEP ${index+1} OF ${steps.length}`;
    $('progress-fill').style.width=`${((index+1)/steps.length)*100}%`;
    $('progress-track').setAttribute('aria-valuenow',String(index+1));
    document.querySelectorAll('.step-tab').forEach((tab,i)=>{tab.classList.toggle('active',i===index);tab.classList.toggle('done',i<index);tab.setAttribute('aria-current',i===index?'step':'false');});
    stepContent.innerHTML=`<div class="step-heading"><p class="eyebrow">STAGE ${String(index+1).padStart(2,'0')}</p><h2>${escapeHTML(step.title)}</h2><p>${escapeHTML(step.intro)}</p></div><div class="field-grid">${visibleQuestions(index).map(fieldHTML).join('')}</div>${index===0?'<div class="inline-note">A first website can start small. You can make decisions as you learn; this worksheet is a starting plan, not a permanent contract.</div>':''}`;
    $('previous-button').disabled=index===0;
    $('next-button').innerHTML=index===steps.length-1?'Review my plan <span aria-hidden="true">→</span>':'Continue <span aria-hidden="true">→</span>';
    formAlert.hidden=true;
  }
  function readVisibleInputs(){
    visibleQuestions(state.currentStep).forEach(q=>{
      const inputs=[...stepContent.querySelectorAll(`[name="${q.id}"]`)];
      if(q.type==='checkbox') state.answers[q.id]=inputs.filter(i=>i.checked).map(i=>i.value);
      else if(q.type==='radio'){const checked=inputs.find(i=>i.checked);state.answers[q.id]=checked?checked.value:'';}
      else if(inputs[0]) state.answers[q.id]=inputs[0].value;
    });
    // Remove answers to fields that became irrelevant after a conditional choice changed.
    questions.flat().forEach(q=>{if(!isVisible(q)) delete state.answers[q.id];});
    saveState();
  }
  function validateStep(){
    readVisibleInputs();
    const missing=visibleQuestions(state.currentStep).filter(q=>q.required && (q.type==='checkbox'?!Array.isArray(state.answers[q.id])||state.answers[q.id].length===0:!String(state.answers[q.id]||'').trim()));
    if(missing.length){formAlert.textContent=`Please complete the required item${missing.length>1?'s':''}: ${missing.map(q=>q.label).join('; ')}.`;formAlert.hidden=false;const q=missing[0];const el=stepContent.querySelector(`[name="${q.id}"]`);if(el)el.focus();return false;}
    formAlert.hidden=true;return true;
  }
  function showReview(){
    $('planner-form').hidden=true;$('final-panel').hidden=false;
    $('review-content').innerHTML=steps.map((step,i)=>{
      const rows=visibleQuestions(i).filter(q=>{const v=state.answers[q.id];return Array.isArray(v)?v.length:typeof v==='string'?v.trim():Boolean(v);});
      return `<section class="review-section"><div class="review-section-head"><h3>${String(i+1).padStart(2,'0')} · ${escapeHTML(step.title)}</h3><button type="button" data-edit-step="${i}">Edit section</button></div><dl class="review-answers">${rows.length?rows.map(q=>`<div class="review-item"><dt>${escapeHTML(q.label)}</dt><dd>${escapeHTML(Array.isArray(state.answers[q.id])?state.answers[q.id].join(', '):state.answers[q.id])}</dd></div>`).join(''):'<p class="review-empty">No answers added in this section.</p>'}</dl></section>`;
    }).join('');
    window.scrollTo({top:$('final-panel').getBoundingClientRect().top+window.scrollY-20,behavior:'smooth'});
  }
  function editStep(index){state.currentStep=index;$('final-panel').hidden=true;$('planner-form').hidden=false;renderStep();window.scrollTo({top:$('planner-form').getBoundingClientRect().top+window.scrollY-20,behavior:'smooth'});}
  $('next-button').addEventListener('click',()=>{if(!validateStep())return;if(state.currentStep<steps.length-1){state.currentStep++;renderStep();}else showReview();});
  $('previous-button').addEventListener('click',()=>{readVisibleInputs();if(state.currentStep>0){state.currentStep--;renderStep();}});
  $('step-nav').addEventListener('click',e=>{const tab=e.target.closest('[data-step]');if(!tab)return;const target=Number(tab.dataset.step);if(target<=state.currentStep){readVisibleInputs();state.currentStep=target;renderStep();}});
  stepContent.addEventListener('change',()=>{readVisibleInputs();renderStepPreservingFocus();});
  stepContent.addEventListener('input',e=>{if(e.target.matches('input[type=text],textarea')){const q=e.target.name;state.answers[q]=e.target.value;saveState();}});
  function renderStepPreservingFocus(){
    // Re-render only when a conditional question may have changed; preserve the user's position.
    const y=window.scrollY;renderStep();window.scrollTo(0,y);
  }
  $('review-content').addEventListener('click',e=>{const btn=e.target.closest('[data-edit-step]');if(btn)editStep(Number(btn.dataset.editStep));});
  $('back-to-edit').addEventListener('click',()=>editStep(0));
  $('start-over').addEventListener('click',()=>{if(!confirm('Start a new worksheet? This will erase the answers saved in this browser.'))return;state.answers={};state.currentStep=0;saveState();$('final-panel').hidden=true;$('planner-form').hidden=false;renderStep();});
  function collectBrief(){
    const sections=steps.map((step,i)=>({title:step.title,items:visibleQuestions(i).filter(q=>{const v=state.answers[q.id];return Array.isArray(v)?v.length:typeof v==='string'?v.trim():Boolean(v);}).map(q=>({label:q.label,value:Array.isArray(state.answers[q.id])?state.answers[q.id].join(', '):state.answers[q.id]}))}));
    return {title:'Litdom Website Project Brief',brand:state.answers.brandName||'Untitled website project',generatedAt:new Date(),sections};
  }
  async function downloadPDF(){
    const button=$('download-pdf');button.disabled=true;button.textContent='Preparing your PDF…';
    try{if(!window.LitdomPDF)throw new Error('The PDF generator has not loaded. Check your internet connection and refresh the page.');await window.LitdomPDF.download(collectBrief());$('email-status').textContent='Your PDF has been generated.';$('email-status').className='email-status success';}
    catch(err){alert(err.message||'The PDF could not be generated. Please try again.');}
    finally{button.disabled=false;button.innerHTML='Download project brief <span aria-hidden="true">↓</span>';}
  }
  $('download-pdf').addEventListener('click',downloadPDF);$('download-again').addEventListener('click',downloadPDF);
  $('email-form').addEventListener('submit',async e=>{
    e.preventDefault();const status=$('email-status'),button=$('send-email'),email=$('email-address').value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.textContent='Enter a valid email address.';status.className='email-status error';return;}
    if(!EMAIL_ENDPOINT){status.textContent='Email delivery is not configured yet. You can still download your PDF above.';status.className='email-status error';return;}
    button.disabled=true;button.textContent='Preparing…';status.textContent='Preparing your project brief…';status.className='email-status';
    try{
      const blob=await window.LitdomPDF.createBlob(collectBrief());
      if(blob.size>7*1024*1024)throw new Error('This PDF is too large for the email delivery limit. Download it directly instead.');
      const base64=await blobToBase64(blob);
      const body=new URLSearchParams({email,pdfBase64:base64,fileName:'Litdom-Website-Project-Brief.pdf',brand:state.answers.brandName||'Website project'});
      await fetch(EMAIL_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body});
      status.textContent='Your request was submitted. This browser cannot verify whether the email was delivered; please check your inbox and spam folder shortly.';status.className='email-status';
    }catch(err){status.textContent=err.message||'We could not submit the email request. Please download your PDF instead.';status.className='email-status error';}
    finally{button.disabled=false;button.textContent='Send PDF';}
  });
  function blobToBase64(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(new Error('Could not prepare the PDF attachment.'));reader.readAsDataURL(blob);});}
  $('year').textContent=new Date().getFullYear();
  loadState();renderStep();
})();
