/* Browser controller: no API credentials; real speech where supported. */
'use strict';
const C=window.Civic;
const $=id=>document.getElementById(id);
let lang='te',state=C.makeCase(),recognition=null,listening=false,speaking=false,lastPrompt='',failures=0,sessionId=0;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const synth=window.speechSynthesis;
const labels={te:{yes:'అవును',no:'కాదు',mic:'నొక్కి మాట్లాడండి',sample:'నమూనా బిల్లు',listen:'వింటున్నాను…'},hi:{yes:'हाँ',no:'नहीं',mic:'बोलने के लिए दबाएँ',sample:'नमूना बिल',listen:'सुन रहा हूँ…'},en:{yes:'Yes',no:'No',mic:'Tap to speak',sample:'Try sample bill',listen:'Listening…'}};
function append(role,text){
 const item=document.createElement('div');item.className='bubble '+role;
 const name=document.createElement('small');name.textContent=role==='user'?'Citizen':'Sahaya Vaani';
 item.append(name,document.createTextNode(text));$('messages').append(item);
 $('messages').scrollTop=$('messages').scrollHeight;
}
function status(text){$('status').textContent=text;}
function speak(text){
 if(!synth){status('Spoken playback unavailable. Read the response.');return;}
 synth.cancel();
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang=C.locales[lang];utterance.rate=.88;
 const voice=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang));
 if(voice)utterance.voice=voice;
 else if(lang!=='en'){status('No matching speech voice found. Read the response or install the language voice.');return;}
 speaking=true;status('Speaking…');
 utterance.onend=()=>{speaking=false;status(labels[lang].mic);};
 utterance.onerror=()=>{speaking=false;status('Playback unavailable. You can read the response.');};
 synth.speak(utterance);
}
function question(key,extra=''){
 const text=(extra?extra+' ':'')+C.messages[lang][key];
 lastPrompt=text;$('prompt').textContent=text;append('assistant',text);speak(text);
}
function correctionHint(){
 return lang==='te'?'బిల్లు పెరిగింది. ఇది తప్పు అని ఇంకా నిర్ధారణ కాలేదు. మీటర్ రీడింగ్, వినియోగం లేదా బకాయిలు పరిశీలించాలి.':lang==='hi'?'बिल बढ़ा है। अभी त्रुटि प्रमाणित नहीं है। खपत, मीटर रीडिंग या बकाया की जाँच करें।':'The bill increased, but an error is not established. Consumption, readings or arrears may explain it.';
}
function reviewSummary(){
 const ask=lang==='te'?'మీటర్ రీడింగ్ మరియు బిల్లు పరిశీలించి, తప్పులు ఉంటే సరిచేయమని అభ్యర్థిస్తున్నాం.':lang==='hi'?'मीटर रीडिंग और बिल की जाँच तथा प्रमाणित त्रुटि को सुधारने का अनुरोध है।':'The complaint requests inspection of the meter reading and charges, and correction if an error is confirmed.';
 return C.summary(state,lang)+' '+ask;
}
function process(text,source){
 if(!text.trim())return;
 append('user',text+(source==='text'?' [text fallback]':''));
 const result=C.receive(state,text);
 failures=result.failed?failures+1:0;
 render();
 if(result.key==='confirm')question('confirm',C.summary(state,lang)+' '+correctionHint());
 else if(result.key==='review')question('review',reviewSummary());
 else if(result.key==='done')question('done',state.sample?(lang==='en'?'This is a fictional sample.':lang==='te'?'ఇది నమూనా మాత్రమే.':'यह केवल नमूना है।'):'');
 else question(result.key);
 if(failures>=2){$('fallback').open=true;addChoices(true);}
}
function addChoices(force=false){
 $('choices').replaceChildren();
 const list=[];
 if(['confirm','prepare','review'].includes(state.stage)||force){list.push([labels[lang].yes,labels[lang].yes],[labels[lang].no,labels[lang].no]);}
 if(force){list.push(['Retry microphone',null]);}
 for(const [label,value] of list){
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>value===null?startListening():process(value,'tap');$('choices').append(b);
 }
}
function render(){
 document.documentElement.lang=lang;
 $('heading').textContent=C.messages[lang].welcome;
 $('mic').setAttribute('aria-label',labels[lang].mic);
 $('sample').textContent=labels[lang].sample;
 $('sampleNotice').hidden=!state.sample;
 const active=state.stage!=='home';
 const review=['review','done'].includes(state.stage);
 const done=state.stage==='done';
 $('stage').textContent=done?'04 / 04 · Action pack':review?'03 / 04 · Review':active?'02 / 04 · Conversation':'01 / 04 · Voice home';
 $('bill').hidden=!active;
 $('previous').textContent=C.money(state.previous);
 $('current').textContent=C.money(state.current);
 $('billSource').textContent=state.sample?'Fictional reference bill: ₹1,850. Enter amounts by speaking.':'Amounts reported by citizen; not verified against official records.';
 $('billMeta').textContent=[state.place,state.provider].filter(Boolean).join(' · ');
 $('difference').textContent=state.previous!==null&&state.current!==null?'Change: '+C.money(state.current-state.previous):'Waiting for both amounts.';
 $('review').hidden=!review;
 $('action').hidden=!done;
 if(review){const g=C.grievance(state);$('grievance').textContent=g.en+'\n\n'+(lang==='hi'?g.hi:g.te);}
 if(done)renderAction();
 addChoices();
}
function renderAction(){
 $('caseStatus').textContent=state.sample?'Fictional demo · Do not submit':'Prepared · Not submitted';
 const route=C.routes[state.provider];
 $('links').replaceChildren();
 if(route){
  $('route').textContent=(state.sample?'Example official channel: ':'Confirmed utility name supplied by citizen: ')+route.name+'. Check your bill, confirm the current procedure, and contact '+route.phone+' for complaint guidance.';
  for(const [label,url] of [['Official utility website',route.url],['Official source',route.source],['Check existing complaint status',route.status]]){
   if(!url)continue;
   const p=document.createElement('p'),a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';p.append(a);$('links').append(p);
  }
 }else $('route').textContent=C.messages[lang].unknown;
}
function stopAudio(){if(synth)synth.cancel();speaking=false;status(labels[lang].mic);}
function endMic(){listening=false;$('mic').classList.remove('listening');}
function recover(error){
 endMic();failures++;
 const info={ 'not-allowed':'Microphone permission denied. Allow microphone access in Chrome site settings.', 'audio-capture':'No microphone was detected.',network:'Speech service unavailable. Check your internet connection and retry.', 'no-speech':'No speech detected. Try again in a quieter place.', 'service-not-allowed':'This browser does not allow speech recognition.'};
 status(info[error]||'Speech recognition could not finish. Retry.');
 if(failures>=2){$('fallback').open=true;addChoices(true);}
 if(error==='no-speech'){append('assistant',C.messages[lang].retry);speak(C.messages[lang].retry);}
}
function startListening(){
 if(!SR){status('Speech recognition unavailable in this browser. Try Chrome or use assisted input.');$('fallback').open=true;return;}
 if(listening){recognition.stop();return;}
 stopAudio();
 const id=++sessionId;const rec=new SR();recognition=rec;
 rec.lang=C.locales[lang];rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=1;
 let finalText='',gotError=false;
 rec.onstart=()=>{if(id!==sessionId)return;listening=true;$('mic').classList.add('listening');status(labels[lang].listen);};
 rec.onresult=e=>{
  if(id!==sessionId)return;
  let interim='';
  for(let i=e.resultIndex;i<e.results.length;i++){
   if(e.results[i].isFinal)finalText+=e.results[i][0].transcript+' ';
   else interim+=e.results[i][0].transcript;
  }
  status(finalText+interim||labels[lang].listen);
 };
 rec.onerror=e=>{if(id!==sessionId)return;gotError=true;recover(e.error);};
 rec.onend=()=>{
  if(id!==sessionId)return;endMic();
  if(finalText.trim()){status('Speech recognised');process(finalText.trim(),'voice');}
  else if(!gotError)recover('no-speech');
 };
 try{rec.start();}catch(e){recover(e.name);}
}
function reset(sample=false){
 sessionId++;if(recognition)try{recognition.abort();}catch(e){}
 endMic();stopAudio();state=C.makeCase(sample);failures=0;
 $('messages').replaceChildren();$('fallback').open=false;$('utterance').value='';render();
 question(sample?'sample':'welcome');
}
function exportText(){const g=C.grievance(state);return g.en+'\n\n'+(lang==='hi'?g.hi:g.te);}
function download(){
 const url=URL.createObjectURL(new Blob([exportText()],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download=state.sample?'sample-grievance.txt':'electricity-grievance.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('mic').onclick=startListening;
$('replay').onclick=()=>speak(lastPrompt||C.messages[lang].welcome);
$('stop').onclick=()=>{stopAudio();if(listening)recognition.stop();};
$('sample').onclick=()=>reset(true);
$('reset').onclick=()=>reset(false);
$('language').onchange=e=>{lang=e.target.value;sessionId++;if(recognition)try{recognition.abort();}catch(err){}endMic();stopAudio();render();const k=state.stage==='home'?'welcome':state.stage;question(k,k==='confirm'?C.summary(state,lang):k==='review'?reviewSummary():'');};
$('textForm').onsubmit=e=>{e.preventDefault();const text=$('utterance').value;$('utterance').value='';process(text,'text');};
$('readReview').onclick=()=>speak(reviewSummary());
$('download').onclick=download;
$('print').onclick=()=>window.print();
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(exportText());status('Complaint copied');}catch(e){status('Copy unavailable. Use Download instead.');}};
render();lastPrompt=C.messages[lang].welcome;$('prompt').textContent=lastPrompt;append('assistant',lastPrompt);
if(!SR){status('Microphone recognition unsupported in this browser. Try Chrome.');$('fallback').open=true;}else status(labels[lang].mic);
