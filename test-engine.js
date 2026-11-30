const assert = require('node:assert/strict');
const C = require('./engine.js');
assert.deepEqual(C.amounts('₹1,850'), [1850]);
assert.deepEqual(C.amounts('౪౫౦'), [450]);
assert.deepEqual(C.amounts('१८५०'), [1850]);
assert.deepEqual(C.billUpdate('Last month 450, ఈ నెల 1800 వచ్చింది', 'evidence'), { previous: 450, current: 1800 });
assert.deepEqual(C.billUpdate('1800 కాదు, 1850', 'confirm'), { current: 1850 });
const s = C.makeCase(true);
assert.equal(C.receive(s, 'Last month 450, ఈ నెల 1800 వచ్చింది').key, 'reason');
assert.equal(C.receive(s, 'Usage is unchanged').key, 'confirm');
assert.equal(C.receive(s, '1800 కాదు, 1850').key, 'confirm');
assert.equal(s.previous, 450);
assert.equal(s.current, 1850);
assert.equal(C.receive(s, 'yes').key, 'prepare');
assert.equal(C.receive(s, 'yes').key, 'review');
assert.equal(C.receive(s, 'confirm').key, 'done');
assert.match(C.grievance(s).en, /FICTIONAL DEMONSTRATION/);
assert.match(C.grievance(s).en, /₹1,850/);
assert.equal(C.intent('కరెంట్ బిల్లు చాలా ఎక్కువ'), 'electricity');
assert.equal(C.intent('बिजली का बिल ज्यादा है'), 'electricity');
assert.equal(C.receive(C.makeCase(), 'pension').key, 'unsupported');
// Regression tests from actual Android Telugu speech transcription.
assert.deepEqual(C.billUpdate('లాస్ట్ మంత్ 450 ఈనెల 1800 వచ్చింది', 'evidence'), { previous: 450, current: 1800 });
assert.deepEqual(C.billUpdate('ఈనెల 1800 లాస్ట్ మంత్ 450', 'evidence'), { previous: 450, current: 1800 });
assert.deepEqual(C.billUpdate('గతనెల 450 ఈ నెల 1800', 'evidence'), { previous: 450, current: 1800 });
assert.deepEqual(C.billUpdate('లాస్ట్ మంత్ 450', 'evidence'), { previous: 450 });
assert.deepEqual(C.billUpdate('ఈనెల 1800', 'evidence'), { current: 1800 });
assert.deepEqual(C.billUpdate('450 1800', 'evidence'), {});
assert.deepEqual(C.billUpdate('लास्ट मंथ 450 इस महीने 1800', 'evidence'), { previous: 450, current: 1800 });
const live = C.makeCase();
assert.equal(C.receive(live, 'ఈ నెల కరెంట్ బిల్లు ఎక్కువ వచ్చింది ఏం చేయాలి').key, 'evidence');
assert.equal(C.receive(live, 'లాస్ట్ మంత్ 450 ఈనెల 1800 వచ్చింది').key, 'place');
assert.equal(live.previous, 450);
assert.equal(live.current, 1800);
C.receive(live, 'Kakinada Andhra Pradesh');
C.receive(live, 'APEPDCL');
C.receive(live, 'ఎప్పటిలాగే వాడాను');
assert.equal(C.receive(live, '1800 కాదు 1850').key, 'confirm');
assert.equal(live.previous, 450);
assert.equal(live.current, 1850);
console.log('All engine checks passed. Browser voice and Docker require separate testing.');
// V2 regressions from the citizen's screenshots and exports.
assert.equal(C.provider('ఏపీ ఈపీడీసీఎల్'), 'APEPDCL');
assert.equal(C.provider('एपी ईपीडीसीएल'), 'APEPDCL');
assert.equal(C.englishPlace('ఆంధ్రప్రదేశ్ కాకినాడ'), 'Kakinada, Andhra Pradesh');
assert.deepEqual(C.extractBill('APEPDCL\nTotal Amount Due: Rs. 1,850\nConsumer No: 123456789'), { provider: 'APEPDCL', current: 1850, service: '123456789' });
assert.deepEqual(C.extractBill('unreadable random 500'), { provider: null, current: null, service: null });
const v2 = C.makeCase();
for (const x of ['ఈ నెల కరెంట్ బిల్లు ఎక్కువ వచ్చింది', 'లాస్ట్ మంత్ 450 ఈనెల 1800 వచ్చింది', 'ఆంధ్రప్రదేశ్ కాకినాడ', 'ఏపీ ఈపీడీసీఎల్', "I don't know", '1800 కాదు 1850', 'అవును', 'అవును'])
    C.receive(v2, x);
assert.equal(v2.stage, 'review');
assert.equal(v2.provider, 'APEPDCL');
assert.equal(v2.current, 1850);
assert.doesNotMatch(C.grievance(v2).en, /I don't know/);
assert.match(C.grievance(v2).en, /Kakinada, Andhra Pradesh/);
assert.match(C.grievance(v2).en, /₹1,400/);
assert.equal(C.receive(v2, 'add details').key, 'service');
assert.equal(C.receive(v2, '123456789').key, 'name');
assert.equal(C.receive(v2, 'Sample Citizen').key, 'contact');
assert.equal(C.receive(v2, 'skip').key, 'review');
assert.match(C.grievance(v2).en, /123456789/);
assert.match(C.grievance(v2).en, /Sample Citizen/);
assert.equal(C.receive(v2, 'అవును').key, 'done');
const combined = C.makeCase();
C.receive(combined, 'Electricity bill last month 450 this month 1800');
assert.equal(combined.stage, 'place');
console.log('V2 regression checks passed.');

// V3: retain the electricity engine and exercise all additional workflows.
const V = require('./services.js');
const journeys = [
 ['మా వీధిలో మూడు రోజులుగా నీళ్లు రావడం లేదు','municipal',['Kakinada, Andhra Pradesh','Near school','10 houses']],
 ['ఆదాయ ధృవీకరణ పత్రం కావాలి','income',['Kakinada, Andhra Pradesh','Scholarship','yes','no']],
 ['వృద్ధాప్య పింఛను కావాలి','pension',['Kakinada, Andhra Pradesh','65','yes','no']],
 ['భూమి రికార్డులు కావాలి','land',['Kakinada, Andhra Pradesh','Adangal','unknown','Personal records']],
 ['నా ఓటర్ కార్డులో అడ్రస్ మార్చాలి','voter',['Kakinada, Andhra Pradesh','yes','yes']],
 ['మా ఊరిలో రోడ్డు పనులకు ఎంత డబ్బు ఖర్చు చేశారో తెలుసుకోవాలి','rti',['Kakinada, Andhra Pradesh','Municipality','2025-26']]
];
for(const [initial,kind,answers] of journeys){
 const s=V.makeCase();assert.equal(V.receive(s,initial).key,'svcField');assert.equal(s.kind,kind);
 for(const [i,answer] of answers.entries()){assert.equal(V.receive(s,answer).key,i===answers.length-1?'confirm':'svcField');}
 assert.equal(V.receive(s,'change').key,'svcEdit');assert.equal(V.receive(s,'1').key,'svcField');assert.equal(V.receive(s,answers[0]).key,'confirm');
 for(const stage of ['done']) assert.equal(V.receive(s,'yes').key,stage);
 const doc=V.grievance(s);for(const lang of ['en','te','hi'])assert.ok(doc[lang].length>100);
 if(kind==='rti')assert.equal(V.serviceLinks(s).length,0);
 if(kind==='pension')assert.match(V.serviceGuidance(s,'en'),/appear met/);
 if(kind==='income')assert.match(doc.en,/Identity proof available: No/);
 console.log('V3 workflow passed: '+kind);
}
assert.equal(V.classify('income certificate'),'income');assert.equal(V.classify('आय प्रमाणपत्र'),'income');assert.equal(V.classify('electricity bill too high'),'electricity');assert.equal(V.classify('widow pension'),null);
const s3=V.makeCase();assert.equal(V.receive(s3,'electricity bill too high').key,'evidence');assert.equal(V.receive(s3,'last month 450 this month 1800').key,'place');
const r=V.makeCase();V.receive(r,'RTI request');for(const a of ['Delhi','Ministry','central','Copies of records','2025'])V.receive(r,a);assert.equal(V.serviceLinks(r).length,2);
const p3=V.makeCase();V.receive(p3,'old age pension');for(const a of ['Delhi','55','yes','no'])V.receive(p3,a);assert.match(V.serviceGuidance(p3,'en'),/not met/);assert.ok(!V.serviceLinks(p3).some(a=>a[2]==='ap'));
const u=V.makeCase();assert.equal(V.receive(u,'passport renewal').key,'unsupported');
console.log('All V3 engine and jurisdiction checks passed.');

// V3.1 conversation tests: factual fields remain unchanged; language is separate.
for(const [initial,kind,answers] of journeys){
 const s=V.makeCase(); V.receive(s,initial); const before=JSON.stringify(s);
 for(const l of ['en','te','hi']) assert.ok(V.conversational(s,'svcField',l,'',{beforeStage:'home'}).length>30);
 assert.equal(JSON.stringify(s),before);
 for(const a of answers) V.receive(s,a);
 for(const l of ['en','te','hi']) assert.ok(V.conversational(s,'confirm',l,V.summary(s,l)).includes(V.summary(s,l)));
}
const cv=V.makeCase(); V.receive(cv,'electricity bill too high'); V.receive(cv,'last month 450 this month 1800');
assert.match(V.conversational(cv,'place','te','',{amountsChanged:true}),/1350 రూపాయలు ఎక్కువ/);
V.receive(cv,'Kakinada Andhra Pradesh'); V.receive(cv,'APEPDCL'); V.receive(cv,'usage unchanged'); V.receive(cv,'1800 కాదు 1850');
assert.match(V.conversational(cv,'confirm','en',V.summary(cv,'en'),{amountsChanged:true}),/1850/);
assert.match(V.conversational(cv,'confirm','en',V.summary(cv,'en'),{amountsChanged:true}),/updated/);
assert.equal(V.preferredVoice([{lang:'en-US',name:'Natural'},{lang:'te-IN',name:'Regular'},{lang:'te-IN',name:'Neural'}],'te-IN').name,'Neural');
assert.equal(V.preferredVoice([{lang:'en-US',name:'Natural'}],'te-IN'),undefined);
console.log('V3.1 contextual dialogue and voice selection checks passed.');

// V3.2 adaptive scenarios based on citizen dialogues.
const water=V.makeCase();V.receive(water,'మా వీధిలో మూడు రోజులుగా నీళ్లు రావడం లేదండి');
assert.equal(water.answers.issue,'waterUnavailable');
// Plain and polite forms of interruption are tested separately below.
const w=V.makeCase();assert.equal(V.receive(w,'మా వీధిలో మూడు రోజులుగా నీళ్లు రావడం లేదు అండి').key,'svcField');assert.equal(w.answers.issue,'waterUnavailable');assert.match(w.answers.duration,/మూడు రోజులు/);
V.receive(w,'పీదపాడు, కాకినాడ జిల్లా, ఆంధ్రప్రదేశ్');V.receive(w,'ప్రధాన వీధి');assert.equal(V.receive(w,'పది ఇళ్లు').key,'confirm');assert.equal(w.answers.affected,'10');assert.equal(V.receive(w,'పది కాదు, పన్నెండు ఇళ్లు').corrected,true);assert.equal(w.answers.affected,'12');assert.equal(V.receive(w,'అవును, చేయండి').key,'done');assert.match(V.grievance(w).en,/Affected households \(reported\): 12/);
assert.equal(V.receive(w,'నా ఓటరు కార్డులో అడ్రస్ మార్చాలి').key,'switch');assert.equal(w.kind,'municipal');assert.equal(V.receive(w,'కాదండి').key,'done');assert.equal(w.kind,'municipal');assert.equal(V.receive(w,'నా ఓటరు కార్డులో అడ్రస్ మార్చాలి').key,'switch');assert.equal(V.receive(w,'అవునండి').key,'svcField');assert.equal(w.kind,'voter');assert.equal(w.answers.affected,undefined);
const ps=V.makeCase();assert.equal(V.receive(ps,'మా అమ్మకి రెండు నెలలుగా పింఛను రావడం లేదు అండి').key,'svcField');assert.equal(ps.kind,'pensionStopped');assert.match(ps.answers.duration,/రెండు నెలలు/);for(const x of ['Rajahmundry, Andhra Pradesh','Old-age pension','67 ఏళ్లు','తెలియదండి'])V.receive(ps,x);assert.equal(ps.stage,'confirm');assert.equal(V.receive(ps,'అవునండి').key,'done');assert.match(V.grievance(ps).en,/restore the pension if eligibility continues/);assert.doesNotMatch(V.grievance(ps).en,/BPL/);
const inc=V.makeCase();V.receive(inc,'మా కూతురి స్కాలర్షిప్ కోసం ఆదాయ ధృవీకరణ పత్రం కావాలి');assert.match(inc.answers.purpose,/స్కాలర్షిప్/);V.receive(inc,'ఆంధ్రప్రదేశ్ కాకినాడ');assert.equal(V.services.income.fields[inc.cursor].id,'proof');V.receive(inc,'అవునండి');V.receive(inc,'లేదండి');assert.equal(inc.stage,'confirm');V.receive(inc,'అవునండి');assert.match(V.grievance(inc).en,/Kakinada, Andhra Pradesh/);
const land=V.makeCase();V.receive(land,'మా భూమికి అడంగల్ కావాలి');assert.equal(land.answers.record,'Adangal');V.receive(land,'Tadepalligudem, Andhra Pradesh');assert.equal(V.services.land.fields[land.cursor].id,'survey');
console.log('V3.2 adaptive extraction, correction, switching and pension interruption checks passed.');

// V3.2.1: protect an in-progress case from unrelated new requests.
const mid=V.makeCase(); V.receive(mid,'మా వీధిలో మూడు రోజులుగా నీళ్లు రావడం లేదండి'); V.receive(mid,'పీదపాడు కాకినాడ జిల్లా');
const beforeSwitch=JSON.stringify(mid.answers); const cursorBefore=mid.cursor;
assert.equal(V.receive(mid,'నా ఓటరు కార్డులో అడ్రస్ మార్చాలి').key,'switch');
assert.equal(JSON.stringify(mid.answers),beforeSwitch); assert.equal(mid.cursor,cursorBefore);
assert.equal(V.receive(mid,'కాదండి').key,'svcField'); assert.equal(JSON.stringify(mid.answers),beforeSwitch);
assert.equal(V.receive(mid,'నా ఓటరు కార్డులో అడ్రస్ మార్చాలి').key,'switch');
assert.equal(V.receive(mid,'అవునండి').key,'svcField'); assert.equal(mid.kind,'voter'); assert.equal(mid.answers.landmark,undefined);
const unpaid=V.makeCase(); assert.equal(V.receive(unpaid,'My pension has not been paid').key,'svcField'); assert.equal(unpaid.kind,'pensionStopped');
for(const x of ['Rajahmundry, Andhra Pradesh','Old-age pension','two months','67','no']) V.receive(unpaid,x);
assert.equal(unpaid.stage,'confirm'); assert.equal(unpaid.answers.notice,'unknown');
console.log('V3.2.1 mid-case switch and pension interruption checks passed.');

const statusCase=V.makeCase(); assert.equal(V.receive(statusCase,'I want to check pension status').key,'pensionStatus'); assert.equal(statusCase.stage,'home'); assert.match(V.conversational(statusCase,'pensionStatus','en'),/cannot check live/);
console.log('V3.2.1 pension status guard passed.');

// V3.2.2: exact Android transcript and recovery paths.
const speech=V.makeCase();
V.receive(speech,'మా వీధిలో మూడు రోజులుగా నీళ్లు రావడం లేదు చాలా ఇబ్బందిగా ఉంది');
V.receive(speech,'కాకినాడ ఆంధ్ర ప్రదేశ్');V.receive(speech,'నాలుగో వీధి ప్రతాప్ నగర్');
assert.equal(V.receive(speech,'మా వీధిలో 10 ఏళ్లకు నీళ్లు రావడం లేదు').key,'houseClarify');
assert.equal(speech.answers.affected,undefined);
assert.equal(V.receive(speech,'10 కాదు 12 ఇల్లు').corrected,true);
assert.equal(speech.answers.affected,'12');
assert.equal(V.receive(speech,'కాదు').key,'svcEdit');
assert.equal(V.receive(speech,'ఐదు').key,'svcField');
assert.equal(V.receive(speech,'10 ఇల్లు').key,'confirm');
assert.equal(speech.answers.affected,'10');
assert.equal(V.receive(speech,'10 కాదు 12 ఇల్లు').corrected,true);
assert.equal(speech.answers.affected,'12');
assert.equal(V.receive(speech,'కాదు').key,'svcEdit');
assert.equal(V.receive(speech,'ఐదు ఇబ్బంది పడుతున్న ఇల్లు').key,'svcField');
assert.equal(V.receive(speech,'పన్నెండు').key,'confirm');
assert.equal(speech.answers.affected,'12');
assert.equal(V.receive(speech,'అవునండి').key,'done');
assert.match(V.grievance(speech).en,/Affected households \(reported\): 12/);
assert.equal(V.receive(speech,'కాదు').key,'svcEdit');
assert.equal(V.receive(speech,'ఇంకో సమస్య కూడా ఉంది').key,'switch');
assert.equal(V.receive(speech,'కాదు').key,'svcEdit');
assert.equal(speech.answers.affected,'12');
assert.equal(V.receive(speech,'ఇంకో సమస్య కూడా ఉంది').key,'switch');
assert.equal(V.receive(speech,'అవునండి').key,'welcome');
assert.equal(speech.stage,'home');
console.log('V3.2.2 exact Android speech transcript and correction recovery passed.');
