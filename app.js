/* Sahaya Vaani V3.2.1: real browser speech, explicit opt-in auto listening, optional OCR. */
'use strict';
const C = window.Civic, $ = id => document.getElementById(id);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition, synth = window.speechSynthesis;
const strings = {
    brand: ['Civic assistant · V3.2.1', 'పౌర సేవల సహాయకుడు · V3.2.1', 'नागरिक सेवा सहायक · V3.2.1'], prototype: ['Prototype', 'నమూనా యాప్', 'प्रोटोटाइप'], sub: ['Speak naturally. No forms required.', 'సహజంగా మాట్లాడండి. ఫారాలు అవసరం లేదు.', 'स्वाभाविक रूप से बोलें। फ़ॉर्म की ज़रूरत नहीं।'], sample: ['Try sample bill', 'నమూనా బిల్లు', 'नमूना बिल'], photo: ['Show bill photo', 'బిల్లు ఫోటో చూపండి', 'बिल की फोटो दिखाएँ'], sampleNotice: ['Fictional demo. Do not submit.', 'ఊహాత్మక నమూనా. సమర్పించవద్దు.', 'काल्पनिक नमूना। जमा न करें।'], photoTitle: ['Bill photo', 'బిల్లు ఫోటో', 'बिल की फोटो'], ocrPrivacy: ['Optional English OCR downloads recognition software. Use a sample or redacted bill.', 'ఆంగ్ల అక్షరాలు చదివే సాఫ్ట్‌వేర్ డౌన్‌లోడ్ అవుతుంది. నమూనా లేదా వ్యక్తిగత వివరాలు దాచిన బిల్లు వాడండి.', 'अंग्रेज़ी OCR सॉफ्टवेयर डाउनलोड होता है। नमूना या निजी विवरण छिपाया हुआ बिल इस्तेमाल करें।'], scan: ['Read photo', 'ఫోటో చదవండి', 'फोटो पढ़ें'], clear: ['Remove photo', 'ఫోటో తొలగించండి', 'फोटो हटाएँ'], conversation: ['Conversation', 'సంభాషణ', 'बातचीत'], fallback: ['Optional assisted input', 'అవసరమైతే టైప్ చేయండి', 'ज़रूरत हो तो लिखें'], type: ['Type the same words you would speak', 'చెప్పాలనుకున్న మాటలు టైప్ చేయండి', 'जो कहना चाहते हैं वह लिखें'], send: ['Send', 'పంపండి', 'भेजें'], fallbackHint: ['Text fallback is not voice input.', 'టైప్ చేయడం మాటల ద్వారా ఇచ్చిన ఇన్‌పుట్ కాదు.', 'लिखना आवाज़ से दिया गया इनपुट नहीं है।'], bill: ['Bill comparison', 'బిల్లుల పోలిక', 'बिल की तुलना'], previous: ['Previous bill', 'గత నెల బిల్లు', 'पिछला बिल'], current: ['Current bill', 'ఈ నెల బిల్లు', 'इस महीने का बिल'], billWarning: ['An increase alone does not prove a billing error.', 'బిల్లు పెరగడం వల్ల తప్పు జరిగిందని నిర్ధారణ కాదు.', 'सिर्फ बिल बढ़ना त्रुटि का प्रमाण नहीं है।'], review: ['Grievance review', 'ఫిర్యాదు పరిశీలన', 'शिकायत की समीक्षा'], reviewHint: ['Confirm or correct by speaking.', 'మాటలతో నిర్ధారించండి లేదా సరిచేయండి.', 'बोलकर पुष्टि या सुधार करें।'], readReview: ['Read summary', 'సారాంశం వినండి', 'सारांश सुनें'], addDetails: ['Add optional citizen details', 'ఐచ్ఛిక వ్యక్తిగత వివరాలు చేర్చండి', 'वैकल्पिक व्यक्तिगत विवरण जोड़ें'], action: ['Action pack', 'తదుపరి చర్యలు', 'आगे की कार्रवाई'], download: ['Download complaint (.txt)', 'ఫిర్యాదు డౌన్‌లోడ్ (.txt)', 'शिकायत डाउनलोड (.txt)'], print: ['Print / Save PDF', 'PDF గా సేవ్ / ముద్రణ', 'प्रिंट / PDF सेव'], copy: ['Copy complaint', 'ఫిర్యాదు కాపీ', 'शिकायत कॉपी'], where: ['Where to submit', 'ఎక్కడ సమర్పించాలి', 'कहाँ जमा करें'], before: ['Before an office visit', 'కార్యాలయానికి వెళ్లే ముందు', 'कार्यालय जाने से पहले'], check1: ['Keep latest and previous bills.', 'గత నెల, ఈ నెల బిల్లులు సిద్ధంగా ఉంచండి.', 'पिछला और वर्तमान बिल रखें।'], check2: ['Confirm service number and contact details.', 'సర్వీస్ నంబర్, సంప్రదింపు వివరాలు నిర్ధారించండి.', 'सेवा संख्या और संपर्क विवरण जाँचें।'], check3: ['Keep meter readings or receipts if available.', 'ఉంటే మీటర్ రీడింగులు, రసీదులు ఉంచండి.', 'मीटर रीडिंग और रसीदें हों तो रखें।'], check4: ['Check official requirements before travelling.', 'వెళ్లే ముందు అధికారిక అవసరాలు తెలుసుకోండి.', 'जाने से पहले आधिकारिक आवश्यकताएँ जाँचें।'], checkHint: ['Preparation checklist only. No submission or resolution claimed.', 'ఇది సిద్ధం కావడానికి సూచన మాత్రమే. ఫిర్యాదు సమర్పించలేదు.', 'यह तैयारी सूची है। शिकायत जमा या हल नहीं हुई है।'], privacy: ['Privacy & limitations', 'గోప్యత మరియు పరిమితులు', 'गोपनीयता और सीमाएँ'], privacyText: ['Electricity billing disputes only. Browser speech services may process audio remotely. The app does not retain case details after refresh. Optional OCR loads external software and runs in your browser. Use redacted or fictional data. Not an official government service.', 'విద్యుత్ బిల్లు సమస్యలు మాత్రమే. బ్రౌజర్ మాటలను బయటి సర్వర్‌లో ప్రాసెస్ చేయవచ్చు. పేజీ రిఫ్రెష్ తర్వాత యాప్ వివరాలు ఉంచదు. ఫోటో చదవడానికి బయటి సాఫ్ట్‌వేర్ లోడ్ అవుతుంది. వ్యక్తిగత వివరాలు దాచిన లేదా నమూనా బిల్లు వాడండి. ఇది ప్రభుత్వ యాప్ కాదు.', 'केवल बिजली बिल विवाद। ब्राउज़र आवाज़ को दूरस्थ सेवा पर संसाधित कर सकता है। रिफ्रेश के बाद ऐप केस विवरण नहीं रखता। OCR बाहरी सॉफ्टवेयर लोड करता है। निजी विवरण छिपाएँ या नमूना इस्तेमाल करें। यह सरकारी सेवा नहीं है।'], reset: ['Start a new case', 'కొత్త సమస్య చెప్పండి', 'नया केस शुरू करें'], footer: ['One voice. Many languages. Equal access.', 'ఒక స్వరం. అనేక భాషలు. సమాన అవకాశం.', 'एक आवाज़। अनेक भाषाएँ। समान पहुँच।'], replay: ['Replay', 'మళ్లీ వినండి', 'फिर सुनें'], stop: ['Stop', 'ఆపండి', 'रोकें'], auto: ['Auto-listen after replies (optional)', 'జవాబు తర్వాత స్వయంగా వినడం (ఐచ్ఛికం)', 'जवाब के बाद स्वतः सुनना (वैकल्पिक)'], mic: ['Tap microphone to speak', 'మైక్ నొక్కి మాట్లాడండి', 'माइक दबाकर बोलें'], listen: ['Listening…', 'వింటున్నాను…', 'सुन रहा हूँ…'], speaking: ['Speaking…', 'మాట్లాడుతున్నాను…', 'बोल रहा हूँ…'], yes: ['Yes', 'అవును', 'हाँ'], no: ['No', 'కాదు', 'नहीं'], skip: ['Skip', 'దాటవేయండి', 'छोड़ें'], home: ['Voice home', 'మాట్లాడండి', 'आवाज़ से शुरू करें'], working: ['Conversation', 'సంభాషణ', 'बातचीत'], ready: ['Prepared · Not submitted', 'సిద్ధం · సమర్పించలేదు', 'तैयार · जमा नहीं'], missing: ['Complete missing personal details before filing.', 'సమర్పించే ముందు మిగిలిన వ్యక్తిగత వివరాలు పూర్తి చేయండి.', 'जमा करने से पहले बाकी निजी विवरण भरें।'], source: ['Citizen-reported amounts; not verified.', 'మీరు చెప్పిన మొత్తాలు; అధికారికంగా నిర్ధారించలేదు.', 'आपकी बताई रकम; सत्यापित नहीं।'], sampleSource: ['Fictional reference bill ₹1,850. Speak both amounts.', 'ఊహాత్మక బిల్లు ₹1,850. రెండు మొత్తాలు చెప్పండి.', 'काल्पनिक बिल ₹1,850। दोनों रकम बोलें।'], change: ['Change', 'తేడా', 'अंतर'], waiting: ['Waiting for both amounts.', 'రెండు మొత్తాలు చెప్పండి.', 'दोनों रकम का इंतज़ार है।'], official: ['Official utility website', 'అధికారిక విద్యుత్ సంస్థ వెబ్‌సైట్', 'आधिकारिक बिजली वेबसाइट'], officialSource: ['Official contact / source', 'అధికారిక సంప్రదింపు', 'आधिकारिक संपर्क'], track: ['Check existing complaint status', 'ఇప్పటికే ఇచ్చిన ఫిర్యాదు స్థితి', 'मौजूदा शिकायत की स्थिति'], route: ['Check your bill and current procedure. Complaint guidance:', 'మీ బిల్లు, ప్రస్తుత విధానం నిర్ధారించండి. ఫిర్యాదు సహాయం:', 'अपना बिल और प्रक्रिया जाँचें। शिकायत मार्गदर्शन:'], retry: ['Retry microphone', 'మైక్ మళ్లీ ప్రయత్నించండి', 'माइक फिर आज़माएँ'], network: ['Speech service unavailable. Check connection or use assisted input.', 'మాటలు గుర్తించే సేవ అందుబాటులో లేదు. ఇంటర్నెట్ తనిఖీ చేయండి.', 'आवाज़ सेवा उपलब्ध नहीं। इंटरनेट जाँचें।'], permission: ['Allow microphone in browser site settings.', 'బ్రౌజర్ సెట్టింగుల్లో మైక్ అనుమతి ఇవ్వండి.', 'ब्राउज़र सेटिंग में माइक अनुमति दें।'], noSpeech: ['I could not hear that. Try again in a quiet place.', 'సరిగ్గా వినిపించలేదు. నిశ్శబ్ద ప్రదేశంలో మళ్లీ చెప్పండి.', 'सुनाई नहीं दिया। शांत जगह पर फिर बोलें।'], unavailable: ['Speech recognition unavailable. Try Chrome or assisted input.', 'మాటలు గుర్తించడం అందుబాటులో లేదు. Chrome లేదా టైపింగ్ ప్రయత్నించండి.', 'आवाज़ पहचान उपलब्ध नहीं। Chrome या लिखकर आज़माएँ।'], noVoice: ['Spoken playback unavailable. Read the response.', 'మాటల జవాబు అందుబాటులో లేదు. జవాబు చదవండి.', 'आवाज़ में जवाब उपलब्ध नहीं। उत्तर पढ़ें।'], copied: ['Complaint copied', 'ఫిర్యాదు కాపీ అయింది', 'शिकायत कॉपी हुई'], copyFail: ['Copy unavailable. Download instead.', 'కాపీ కాలేదు. డౌన్‌లోడ్ చేయండి.', 'कॉपी नहीं हुआ। डाउनलोड करें।'], ocrLoading: ['Reading photo; first use needs internet.', 'ఫోటో చదువుతున్నాను; మొదటిసారి ఇంటర్నెట్ అవసరం.', 'फोटो पढ़ रहे हैं; पहली बार इंटरनेट चाहिए।'], ocrFail: ['Could not read photo. Retake or speak the details.', 'ఫోటో చదవలేకపోయాను. మళ్లీ తీయండి లేదా వివరాలు చెప్పండి.', 'फोटो नहीं पढ़ सके। फिर लें या विवरण बोलें।'], ocrOk: ['Possible extracted values. Check the bill and speak the correct details; nothing has been applied automatically.', 'గుర్తించిన వివరాలు. బిల్లు చూసి సరైన వివరాలు చెప్పండి. స్వయంగా నమోదు చేయలేదు.', 'संभावित विवरण। बिल जाँचकर सही विवरण बोलें; कुछ भी अपने आप नहीं भरा गया।'], service: ['Say your service number digit by digit, or say skip.', 'మీ సర్వీస్ నంబర్ అంకెల వారీగా చెప్పండి లేదా దాటవేయండి అనండి.', 'सेवा संख्या अंक-अंक बोलें या छोड़ें कहें।'], name: ['Say your name, or say skip.', 'మీ పేరు చెప్పండి లేదా దాటవేయండి అనండి.', 'अपना नाम बोलें या छोड़ें कहें।'], contact: ['Say your contact number digit by digit, or say skip.', 'మీ ఫోన్ నంబర్ అంకెల వారీగా చెప్పండి లేదా దాటవేయండి అనండి.', 'संपर्क संख्या अंक-अंक बोलें या छोड़ें कहें।'], consent: ['Only enter personal details if you want them in the downloaded letter.', 'డౌన్‌లోడ్ చేసే ఫిర్యాదులో కావాలంటే మాత్రమే వ్యక్తిగత వివరాలు చెప్పండి.', 'डाउनलोड पत्र में चाहिए तभी व्यक्तिगत विवरण बोलें।']
};
Object.assign(strings, {
 review: ['Document review','పత్రం పరిశీలన','दस्तावेज़ समीक्षा'], download: ['Download document (.txt)','పత్రం డౌన్‌లోడ్ (.txt)','दस्तावेज़ डाउनलोड (.txt)'], copy: ['Copy document','పత్రం కాపీ','दस्तावेज़ कॉपी'], official: ['Official website','అధికారిక వెబ్‌సైట్','आधिकारिक वेबसाइट'], where: ['Official next steps','అధికారిక తదుపరి చర్యలు','आधिकारिक अगले कदम'], privacyText: ['Eight representative workflows across six civic categories. Other services are not implemented. Speech services may process audio remotely. Case details are not retained after refresh. Optional bill OCR downloads external software. Use fictional or redacted data. No government integration or official filing.','ఆరు విభాగాల్లో ఎనిమిది నమూనా సేవలు ఉన్నాయి. ఇతర సేవలు ఇంకా లేవు. మాటలను బ్రౌజర్ బయటి సర్వర్‌లో ప్రాసెస్ చేయవచ్చు. రిఫ్రెష్ తర్వాత కేసు వివరాలు ఉండవు. బిల్లు OCR బయటి సాఫ్ట్‌వేర్ వాడుతుంది. వ్యక్తిగత వివరాలు దాచండి. ప్రభుత్వానికి నేరుగా సమర్పించదు.','छह श्रेणियों में आठ उदाहरण सेवाएँ। अन्य सेवाएँ उपलब्ध नहीं। आवाज़ दूरस्थ सेवा पर संसाधित हो सकती है। रिफ्रेश के बाद विवरण नहीं रहते। बिल OCR बाहरी सॉफ्टवेयर लोड करता है। काल्पनिक या संपादित डेटा इस्तेमाल करें। सरकारी पोर्टल में सीधे जमा नहीं होता।'],
 categoryHeading:['How we can help','మేము అందించే సహాయం','हम कैसे मदद कर सकते हैं'], categoryHint:['Speak your request; no category selection needed. These are the implemented examples.','మీ సమస్య చెప్పండి; విభాగం ఎంచుకోవాల్సిన అవసరం లేదు. అందుబాటులో ఉన్న నమూనా సేవలు ఇవి.','अपनी समस्या बोलें; श्रेणी चुनना ज़रूरी नहीं। ये उपलब्ध उदाहरण सेवाएँ हैं।'],
 serviceMissing:['This is a preparation document, not a completed official form. Verify details before filing.','ఇది సిద్ధత పత్రం మాత్రమే, అధికారిక దరఖాస్తు కాదు. సమర్పించే ముందు నిర్ధారించండి.','यह तैयारी दस्तावेज़ है, पूरा सरकारी फॉर्म नहीं। जमा करने से पहले जाँचें।']
});
let lang = 'te' , state = C.makeCase(), recognition = null, listening = false, speaking = false, lastPrompt = '', failures = 0, session = 0, audioId = 0, timer = null, photo = null, photoURL = null, photoId = 0, ocrPromise = null;
const t = k => strings[k]?.[lang === 'te' ? 1 : lang === 'hi' ? 2 : 0] || k;
function status(text) { $('status').textContent = text; }
function append(role, text) { const item = document.createElement('div'), name = document.createElement('small'); item.className = 'bubble ' + role; name.textContent = role === 'user' ? (lang === 'te' ? 'పౌరుడు' : lang === 'hi' ? 'नागरिक' : 'Citizen') : 'Sahaya Vaani'; item.append(name, document.createTextNode(text)); $('messages').append(item); $('messages').scrollTop = $('messages').scrollHeight; }
function scrollPanel(id) { requestAnimationFrame(() => $(id).scrollIntoView({ block: 'start', behavior: 'auto' })); }
function stopAudio() { audioId++; clearTimeout(timer); if (synth)
    synth.cancel(); speaking = false; $('mic').classList.remove('speaking'); }
function endMic() { listening = false; recognition = null; $('mic').classList.remove('listening'); }
function abortMic() { session++; if (recognition)
    try {
        recognition.abort();
    }
    catch (e) { } endMic(); }
function stopAll() { stopAudio(); abortMic(); $('auto').checked = false; status(t('mic')); }
function speak(text, allowAuto = true) {
    stopAudio();
    const id = audioId;
    if (!synth || !window.SpeechSynthesisUtterance) {
        status(t('noVoice'));
        return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = C.locales[lang];
    u.rate = lang === 'te' ? .92 : .94;
    u.pitch = 1.0;
    const voice = C.preferredVoice(synth.getVoices(), C.locales[lang]);
    if (voice)
        u.voice = voice;
    speaking = true;
    $('mic').classList.add('speaking');
    status(t('speaking'));
    u.onend = () => { if (id !== audioId)
        return; speaking = false; $('mic').classList.remove('speaking'); status(t('mic')); if (allowAuto && $('auto').checked && state.stage !== 'done' && failures < 2 && !document.hidden)
        timer = setTimeout(() => { if (id === audioId && $('auto').checked && !document.hidden && !listening)
            startListening(); }, 350); };
    u.onerror = () => { if (id !== audioId)
        return; speaking = false; $('mic').classList.remove('speaking'); $('auto').checked = false; status(t('noVoice')); };
    try {
        synth.speak(u);
    }
    catch (e) {
        u.onerror();
    }
}
function correctionHint() { return lang === 'te' ? 'బిల్లు తేడా మాత్రమే తప్పును నిర్ధారించదు. మీటర్ రీడింగ్, వినియోగం లేదా బకాయిలు పరిశీలించాలి.' : lang === 'hi' ? 'बिल का अंतर त्रुटि साबित नहीं करता। खपत, मीटर रीडिंग या बकाया जाँचें।' : 'A bill difference alone does not prove an error. Check consumption, readings and arrears.'; }
function reviewSummary() { if(state.kind) return C.summary(state,lang) + ' ' + C.serviceGuidance(state,lang); return C.summary(state, lang) + ' ' + (lang === 'te' ? 'బిల్లును పరిశీలించి, తప్పులు ఉంటే సరిచేయమని కోరుతున్నాం.' : lang === 'hi' ? 'बिल की जाँच और प्रमाणित त्रुटि सुधारने का अनुरोध है।' : 'The complaint requests verification and correction of any confirmed error.') + (state.service || state.name || state.contact ? ' ' + [state.service, state.name, state.contact].filter(Boolean).join(', ') : ''); }
function question(key, extra = '', context = {}) {
    let text = C.conversational(state,key,lang,extra,context); if(!text || (['service','name','contact'].includes(key))) text = [extra,t(key)].filter(Boolean).join(' ');
    lastPrompt = text;
    $('prompt').textContent = text;
    append('assistant', text);
    speak(text);
}
function process(text, source) {
    if (!text.trim())
        return;
    stopAudio();
    if (listening)
        abortMic();
    append('user', text + (source === 'text' ? ' [' + t('fallback') + ']' : ''));
    const beforeStage = state.stage, oldPrevious = state.previous, oldCurrent = state.current;
    const result = C.receive(state, text);
    if(result.switched){clearPhoto(); $('messages').replaceChildren(); if(state.initial)append('user',state.initial);}
    const context = {beforeStage:result.switched?'home':beforeStage, corrected:!!result.corrected, failed: !!result.failed, amountsChanged: oldPrevious !== state.previous || oldCurrent !== state.current};
    failures = result.failed ? failures + 1 : 0;
    render();
    if (result.key === 'confirm')
        question('confirm', C.summary(state, lang) + (state.kind ? '' : ' ' + correctionHint()), context);
    else if (result.key === 'review') {
        question('review', reviewSummary(), context);
        scrollPanel('review');
    }
    else if (result.key === 'done') {
        question('done', state.kind ? C.serviceGuidance(state,lang) : state.sample ? t('sampleNotice') : '', context);
        scrollPanel('action');
    }
    else if (result.key === 'service')
        question('service', t('consent'), context);
    else
        question(result.key, '', context);
    if (!['review', 'done'].includes(result.key))
        scrollPanel('conversation');
    if (failures >= 2) {
        $('auto').checked = false;
        $('fallback').open = true;
        addChoices(true);
    }
}
function addChoices(force = false) {
    $('choices').replaceChildren();
    let items = [];
    if (state.pendingSwitch) items.push([t('yes'),t('yes')],[t('no'),t('no')]);
    else if (['confirm', 'prepare', 'review'].includes(state.stage))
        items.push([t('yes'), t('yes')], [t('no'), t('no')]);
    if (!state.pendingSwitch && state.kind && state.stage === 'svcField') { const f=C.services[state.kind].fields[state.cursor]; if(f.type==='yesno') items.push([t('yes'),t('yes')],[t('no'),t('no')]); if(f.type==='yesno'||f.type==='age'||f.type==='level') items.push([t('skip'),t('skip')]); if(f.type==='level') items.push([C.serviceDisplay('central',lang),'central'],[C.serviceDisplay('state',lang),'state']); }
    if (['pensionClarify','voterClarify'].includes(state.stage)) items.push([t('yes'),t('yes')],[t('no'),t('no')]);
    if (['service', 'name', 'contact'].includes(state.stage))
        items.push([t('skip'), t('skip')]);
    if (force)
        items.push([t('retry'), null]);
    for (const [label, value] of items) {
        const b = document.createElement('button');
        b.textContent = label;
        b.onclick = () => value === null ? startListening() : process(value, 'tap');
        $('choices').append(b);
    }
}
function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
    $('mic').setAttribute('aria-label', t('mic'));
    $('sampleNotice').hidden = !state.sample;
    const active = state.stage !== 'home', review = ['review', 'done'].includes(state.stage), done = state.stage === 'done';
    $('heading').textContent = active ? (done ? t('action') : review ? t('review') : t('working')) : C.conversational(state,'welcome',lang);
    $('stage').textContent = done ? '04 / 04 · ' + t('action') : review ? '03 / 04 · ' + t('review') : active ? '02 / 04 · ' + t('working') : '01 / 04 · ' + t('home');
    $('bill').hidden = !active || !!state.kind || ['pensionClarify','voterClarify'].includes(state.stage);
    $('categories').hidden = active;
    $('sample').hidden = active;
    $('photoButton').hidden = !!state.kind || ['pensionClarify','voterClarify'].includes(state.stage);
    $('photoPanel').hidden = !!state.kind || !photo;
    $('categoryHeading').textContent=t('categoryHeading'); $('categoryHint').textContent=t('categoryHint');
    $('categoryGrid').replaceChildren();
    C.categoryNames.forEach((name,i)=>{const card=document.createElement('div'), title=document.createElement('strong'), detail=document.createElement('small');title.textContent=(i+1)+'. '+name[lang];detail.textContent=C.examples[i][lang];card.append(title,detail);$('categoryGrid').append(card);});
    $('caseDetails').hidden=!state.kind;
    if(state.kind){$('serviceTitle').textContent=C.serviceTitle(state,lang);$('serviceFields').replaceChildren();for(const f of C.services[state.kind].fields){const row=document.createElement('div'), k=document.createElement('small'), v=document.createElement('strong');k.textContent=f.label[lang];v.textContent=C.serviceDisplay(state.answers[f.id],lang);row.append(k,v);$('serviceFields').append(row);}}

    $('previous').textContent = C.money(state.previous);
    $('current').textContent = C.money(state.current);
    $('billSource').textContent = t(state.sample ? 'sampleSource' : 'source');
    $('billMeta').textContent = [state.place, state.provider].filter(Boolean).join(' · ');
    $('difference').textContent = state.previous !== null && state.current !== null ? t('change') + ': ' + C.money(state.current - state.previous) : t('waiting');
    $('review').hidden = !review;
    $('action').hidden = !done;
    $('addDetails').hidden = state.sample || done || !!state.kind;
    if (review) {
        const g = C.grievance(state);
        $('grievance').textContent = g.en + '\n\n' + (lang === 'hi' ? g.hi : g.te);
    }
    if (done)
        renderAction();
    addChoices();
}
function renderAction() {
    const list=$('action').querySelector('ul');list.replaceChildren();
    if(state.kind){$('caseStatus').textContent=t('ready');$('missingNotice').textContent=t('serviceMissing');$('route').textContent=C.serviceGuidance(state,lang);$('links').replaceChildren();for(const [label,url] of C.serviceLinks(state)){const p=document.createElement('p'),a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';p.append(a);$('links').append(p);}for(const text of C.serviceChecklist(state,lang)){const li=document.createElement('li');li.textContent=text;list.append(li);}return;}
    for(const key of ['check1','check2','check3','check4']){const li=document.createElement('li');li.dataset.i=key;li.textContent=t(key);list.append(li);}

    $('caseStatus').textContent = state.sample ? t('sampleNotice') : t('ready');
    $('missingNotice').textContent = !state.sample && (!state.service || !state.name || !state.contact) ? t('missing') : '';
    const route = Object.hasOwn(C.routes, state.provider) ? C.routes[state.provider] : null;
    $('links').replaceChildren();
    if (route) {
        $('route').textContent = state.provider + ' · ' + t('route') + ' ' + route.phone + '.';
        for (const [key, url] of [['official', route.url], ['officialSource', route.source], ['track', route.status]]) {
            if (!url)
                continue;
            const p = document.createElement('p'), a = document.createElement('a');
            a.href = url;
            a.textContent = t(key);
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            p.append(a);
            $('links').append(p);
        }
    }
    else
        $('route').textContent = C.messages[lang].unknown;
}
function recover(error) {
    endMic();
    failures++;
    $('auto').checked = false;
    const key = error === 'not-allowed' || error === 'service-not-allowed' ? 'permission' : error === 'network' ? 'network' : error === 'no-speech' ? 'noSpeech' : 'unavailable';
    const msg = t(key);
    status(msg);
    if (error === 'no-speech') {
        append('assistant', msg);
        speak(msg, false);
    }
    if (failures >= 2 || key === 'permission' || key === 'unavailable') {
        $('fallback').open = true;
        addChoices(true);
    }
}
function startListening() {
    if (!SR) {
        recover('unsupported');
        return;
    }
    if (listening) {
        try {
            recognition.stop();
        }
        catch (e) { }
        return;
    }
    stopAudio();
    const id = ++session, rec = new SR();
    recognition = rec;
    listening = true;
    rec.lang = C.locales[lang];
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalText = '', error = false;
    rec.onstart = () => { if (id !== session)
        return; $('mic').classList.add('listening'); status(t('listen')); };
    rec.onresult = e => { if (id !== session)
        return; let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal)
            finalText += e.results[i][0].transcript + ' ';
        else
            interim += e.results[i][0].transcript;
    } status(finalText + interim || t('listen')); };
    rec.onerror = e => { if (id !== session)
        return; error = true; recover(e.error); };
    rec.onend = () => { if (id !== session)
        return; endMic(); if (error)
        return; if (finalText.trim())
        process(finalText.trim(), 'voice');
    else
        recover('no-speech'); };
    try {
        rec.start();
    }
    catch (e) {
        recover(e.name);
    }
}
function reset(sample = false) { stopAll(); clearPhoto(); state = C.makeCase(sample); failures = 0; $('messages').replaceChildren(); $('fallback').open = false; $('utterance').value = ''; render(); question(sample ? 'sample' : 'welcome'); if (sample)
    scrollPanel('conversation');
else
    window.scrollTo(0, 0); }
function exportText() { const g = C.grievance(state); return g.en + '\n\n' + (lang === 'hi' ? g.hi : g.te); }
function download() { const url = URL.createObjectURL(new Blob([exportText()], { type: 'text/plain;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = state.kind ? state.kind+'-action-pack.txt' : state.sample ? 'sample-grievance.txt' : 'electricity-grievance.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
function printLetter() { const g = C.grievance(state), area = $('printArea'); area.replaceChildren(); for (const [code, body] of [['en', g.en], [lang === 'hi' ? 'hi' : 'te', lang === 'hi' ? g.hi : g.te]]) {
    const page = document.createElement('section'), h = document.createElement('h1'), content = document.createElement('div');
    page.className = 'printLetter';
    page.lang = code;
    h.className = 'printTitle';
    h.textContent = C.serviceTitle(state,code);
    content.textContent = body;
    if(state.kind)page.append(content);else page.append(h,content);
    area.append(page);
} window.print(); }
function clearPhoto() { photoId++; photo = null; if (photoURL)
    URL.revokeObjectURL(photoURL); photoURL = null; $('photoInput').value = ''; $('photoPreview').removeAttribute('src'); $('photoPreview').hidden = true; $('photoPanel').hidden = true; $('ocrResult').hidden = true; $('ocrResult').textContent = ''; $('ocrCandidates').textContent = ''; $('ocrStatus').textContent = ''; $('scan').disabled = false; }
function loadOCR() { if (window.Tesseract)
    return Promise.resolve(); if (!ocrPromise)
    ocrPromise = new Promise((resolve, reject) => { const script = document.createElement('script'); script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; const timeout = setTimeout(() => { script.remove(); ocrPromise = null; reject(Error('timeout')); }, 20000); script.onload = () => { clearTimeout(timeout); resolve(); }; script.onerror = () => { clearTimeout(timeout); ocrPromise = null; reject(Error('load')); }; document.head.append(script); }); return ocrPromise; }
async function scanPhoto() { if (!photo)
    return; stopAll(); const id = ++photoId, file = photo; $('scan').disabled = true; $('ocrStatus').textContent = t('ocrLoading'); let worker = null; try {
    await loadOCR();
    if (id !== photoId)
        return;
    worker = await Tesseract.createWorker('eng', 1, { logger: m => { if (id === photoId && m.status === 'recognizing text')
            $('ocrStatus').textContent = t('ocrLoading') + ' ' + Math.round(m.progress * 100) + '%'; } });
    if (id !== photoId)
        return;
    const result = await worker.recognize(file);
    if (id !== photoId)
        return;
    const raw = result.data.text;
    if (!raw.trim())
        throw Error('empty');
    const fields = C.extractBill(raw);
    $('ocrResult').textContent = raw;
    $('ocrResult').hidden = false;
    $('ocrCandidates').textContent = [fields.provider, fields.current !== null ? t('current') + ': ' + C.money(fields.current) : '', fields.service ? t('service') + ' ' + fields.service : ''].filter(Boolean).join(' · ');
    $('ocrStatus').textContent = t('ocrOk');
    speak(t('ocrOk'), false);
}
catch (e) {
    if (id === photoId) {
        $('ocrStatus').textContent = t('ocrFail');
        speak(t('ocrFail'), false);
    }
}
finally {
    if (worker)
        try {
            await worker.terminate();
        }
        catch (e) { }
    if (id === photoId)
        $('scan').disabled = false;
} }
$('photoButton').onclick = () => { stopAll(); $('photoInput').click(); };
$('photoInput').onchange = e => { const f = e.target.files?.[0]; if (!f)
    return; clearPhoto(); photo = f; photoURL = URL.createObjectURL(f); $('photoPreview').src = photoURL; $('photoPreview').hidden = false; $('photoPanel').hidden = false; scrollPanel('photoPanel'); };
$('scan').onclick = scanPhoto;
$('clearPhoto').onclick = clearPhoto;
$('mic').onclick = startListening;
$('replay').onclick = () => { abortMic(); speak(lastPrompt || C.conversational(state,'welcome',lang)); };
$('stop').onclick = stopAll;
$('auto').onchange = () => { if (!$('auto').checked)
    clearTimeout(timer);
else if (!speaking && !listening && state.stage !== 'done')
    startListening(); };
$('sample').onclick = () => reset(true);
$('reset').onclick = () => reset(false);
$('language').onchange = e => { stopAll(); lang = e.target.value; if(state.stage==='home') $('messages').replaceChildren(); render(); const k = state.pendingSwitch ? 'switch' : state.stage === 'home' ? 'welcome' : state.stage; question(k, k === 'confirm' ? C.summary(state, lang) : k === 'review' ? reviewSummary() : ''); };
$('textForm').onsubmit = e => { e.preventDefault(); const text = $('utterance').value; $('utterance').value = ''; process(text, 'text'); };
$('readReview').onclick = () => speak(reviewSummary(), false);
$('addDetails').onclick = () => process('add details', 'tap');
$('download').onclick = download;
$('print').onclick = printLetter;
$('copy').onclick = async () => { try {
    await navigator.clipboard.writeText(exportText());
    status(t('copied'));
}
catch (e) {
    status(t('copyFail'));
} };
document.addEventListener('visibilitychange', () => { if (document.hidden)
    stopAll(); });
render();
lastPrompt = C.conversational(state,'welcome',lang);
$('prompt').textContent = lastPrompt;
append('assistant', lastPrompt);
status(t(SR ? 'mic' : 'unavailable'));
if (!SR)
    $('fallback').open = true;
