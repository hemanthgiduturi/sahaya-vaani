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
 ['మా వీధిలో మూడు రోజులుగా నీళ్లు రావడం లేదు','municipal',['Kakinada, Andhra Pradesh','No water for three days','Near school','3 days']],
 ['ఆదాయ ధృవీకరణ పత్రం కావాలి','income',['Kakinada, Andhra Pradesh','Scholarship','yes','no']],
 ['వృద్ధాప్య పింఛను కావాలి','pension',['Kakinada, Andhra Pradesh','65','yes','no']],
 ['భూమి రికార్డులు కావాలి','land',['Kakinada, Andhra Pradesh','Adangal','unknown','Personal records']],
 ['నా ఓటర్ కార్డులో అడ్రస్ మార్చాలి','voter',['Kakinada, Andhra Pradesh','yes','Samalkot','yes']],
 ['మా ఊరిలో రోడ్డు పనులకు ఎంత డబ్బు ఖర్చు చేశారో తెలుసుకోవాలి','rti',['Kakinada, Andhra Pradesh','Municipality','state','Copies of road work expenditure records','2025-26']]
];
for(const [initial,kind,answers] of journeys){
 const s=V.makeCase();assert.equal(V.receive(s,initial).key,'svcField');assert.equal(s.kind,kind);
 for(const [i,answer] of answers.entries()){assert.equal(V.receive(s,answer).key,i===answers.length-1?'confirm':'svcField');}
 assert.equal(V.receive(s,'change').key,'svcEdit');assert.equal(V.receive(s,'1').key,'svcField');assert.equal(V.receive(s,answers[0]).key,'confirm');
 for(const stage of ['prepare','review','done']) assert.equal(V.receive(s,'yes').key,stage);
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
