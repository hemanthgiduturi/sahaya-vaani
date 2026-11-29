/* Stateless parsing and grievance generation: also runnable in Node for tests. */
(function (root) {
    'use strict';
    const messages = {
        te: { welcome: 'నమస్కారం! మీకు ఏ సహాయం కావాలి?', evidence: 'మీ గత నెల బిల్లు, ఈ నెల బిల్లు ఎంత వచ్చాయో చెప్పండి. ఉదాహరణకు గత నెల 450, ఈ నెల 1800.', previous: 'గత నెల బిల్లు ఎంత వచ్చింది?', current: 'ఈ నెల బిల్లు ఎంత వచ్చింది?', place: 'మీ ఊరు, జిల్లా, రాష్ట్రం చెప్పండి.', provider: 'మీ బిల్లుపై ఉన్న విద్యుత్ సంస్థ పేరు చెప్పండి. తెలియకపోతే తెలియదు అని చెప్పండి.', reason: 'బిల్లు ఎక్కువ రావడానికి సంబంధించి మీకు తెలిసిన వివరాలు చెప్పండి.', confirm: 'వివరాలు సరైనవేనా? అవును అని చెప్పండి లేదా సరిచేయండి.', prepare: 'బిల్లు పరిశీలించమని ఫిర్యాదు సిద్ధం చేయనా? అవును లేదా కాదు అని చెప్పండి.', review: 'ఫిర్యాదు వివరాలు సరైనవేనా? నిర్ధారించండి లేదా సరిచేయండి.', done: 'మీ ఫిర్యాదు సిద్ధంగా ఉంది. ఇంకా అధికారికంగా సమర్పించలేదు. కింద ఉన్న వివరాలు చూడండి.', retry: 'సరిగ్గా అర్థం కాలేదు. ఆ వివరాన్ని మరోసారి చెప్పండి.', unsupported: 'ప్రస్తుతం కరెంట్ బిల్లు సమస్యకు మాత్రమే సహాయం చేయగలను. కరెంట్ బిల్లు సమస్య చెప్పండి.', cancel: 'సరే. ఫిర్యాదు సిద్ధం చేయడానికి మళ్లీ అవును అని చెప్పండి.', correct: 'ఏ వివరాన్ని మార్చాలి? గత నెల లేదా ఈ నెల బిల్లు చెప్పండి.', sample: 'ఇది ఊహాత్మక బిల్లు. గత నెల బిల్లు, ఈ నెల బిల్లు చెప్పండి.', unknown: 'సంస్థ పేరు నిర్ధారించలేకపోయాను. మీ బిల్లుపై ఉన్న అధికారిక సంప్రదింపు వివరాలు ఉపయోగించండి.' },
        hi: { welcome: 'नमस्ते! आपको किस बात में मदद चाहिए?', evidence: 'पिछले महीने और इस महीने का बिजली बिल बताइए। जैसे पिछले महीने 450, इस महीने 1800।', previous: 'पिछले महीने का बिल कितना था?', current: 'इस महीने का बिल कितना है?', place: 'अपना इलाका, जिला और राज्य बताइए।', provider: 'बिल पर लिखी बिजली कंपनी का नाम बताइए। पता नहीं तो कहिए पता नहीं।', reason: 'बिल बढ़ने के बारे में जो जानते हैं, बताइए।', confirm: 'क्या ये जानकारी सही है? हाँ कहें या सुधारें।', prepare: 'क्या मैं बिल की जाँच के लिए शिकायत तैयार करूँ?', review: 'क्या शिकायत सही है? पुष्टि करें या सुधार बताएं।', done: 'शिकायत तैयार है। अभी सरकारी विभाग में जमा नहीं हुई है।', retry: 'मुझे ठीक से समझ नहीं आया। कृपया वही जानकारी फिर बताइए।', unsupported: 'अभी मैं केवल बिजली बिल की समस्या में मदद कर सकता हूँ।', cancel: 'ठीक है। तैयार करने के लिए हाँ कहें।', correct: 'किस रकम में सुधार करना है? पिछले या इस महीने का बिल बताएं।', sample: 'यह काल्पनिक बिल है। पिछले और इस महीने की रकम बताएं।', unknown: 'बिजली कंपनी की पुष्टि नहीं हुई। बिल पर दिए आधिकारिक संपर्क का उपयोग करें।' },
        en: { welcome: 'Namaste! How can I help you?', evidence: 'Tell me last month’s bill and this month’s bill. For example, last month 450, this month 1800.', previous: 'How much was last month’s bill?', current: 'How much is this month’s bill?', place: 'Tell me your locality, district and state.', provider: 'Tell me the electricity company printed on the bill, or say unknown.', reason: 'Tell me what you know about the increased bill.', confirm: 'Are these details correct? Say yes or correct a detail.', prepare: 'Shall I prepare a complaint requesting a billing inspection?', review: 'Is the complaint correct? Say confirm or tell me what to change.', done: 'Your complaint is ready. It has not been submitted to the utility.', retry: 'I did not understand that detail. Please say it again.', unsupported: 'This prototype currently handles electricity billing disputes only.', cancel: 'Okay. Say yes when you want me to prepare the complaint.', correct: 'Which amount should I change? Say last month or this month and the amount.', sample: 'This is a fictional sample. Tell me last month’s bill and this month’s bill.', unknown: 'The utility is not verified. Use the official contact details printed on your bill.' }
    };
    const locales = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const YES = /(^|\b)(yes|confirm|correct|okay|ok|haan|han)(\b|$)|అవును|సరే|కరెక్ట్|నిర్ధారించు|हाँ|हां|सही|ठीक/u;
    const NO = /(^|\b)(no|cancel)(\b|$)|కాదు|వద్దు|नहीं|नही|रद्द/u;
    const LAST = /last|previous|గత|పోయిన|మునుపటి|లాస్ట్|లాస్టు|ప్రీవియస్|पिछले|पिछला|लास्ट|प्रीवियस/u;
    const CURRENT = /this|current|ఈ\s*నెల|ఇప్పుడు|దిస్\s*(?:మంత్|మంథ్)|దిస్మంత్|इस\s*महीने|इस\s*माह|अभी|दिस\s*मंथ/u;
    const NEG = /not| కాదు|కాదు|नहीं|नही|नहीँ/u;
    function normalize(s) {
        return String(s || '').normalize('NFKC').toLowerCase().replace(/[\u200b-\u200d\ufeff]/g, '').replace(/[౦-౯०-९]/g, c => String(c.charCodeAt(0) - (c.charCodeAt(0) >= 0x0c66 ? 0x0c66 : 0x0966))).replace(/(\d),(?=\d)/g, '$1');
    }
    const small = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
    function englishNumber(phrase) {
        const words = phrase.trim().split(/\s+/);
        let total = 0, group = 0, seen = false;
        for (const w of words) {
            if (w === 'and')
                continue;
            if (w in small) {
                group += small[w];
                seen = true;
            }
            else if (w === 'hundred') {
                group = (group || 1) * 100;
                seen = true;
            }
            else if (w === 'thousand') {
                total += (group || 1) * 1000;
                group = 0;
                seen = true;
            }
        }
        return seen ? total + group : null;
    }
    function amounts(s) {
        const v = normalize(s);
        const words = '(?:' + Object.keys(small).join('|') + '|hundred|thousand|and)';
        const pattern = new RegExp('\\d+(?:\\.\\d{1,2})?|\\b' + words + '(?:[ -]+' + words + ')*\\b', 'gi');
        return [...v.matchAll(pattern)].map(m => /^\d/.test(m[0]) ? Number(m[0]) : englishNumber(m[0].replace(/-/g, ' '))).filter(n => n !== null && Number.isFinite(n) && n >= 0 && n <= 10000000);
    }
    function billUpdate(text, stage) {
        const v = normalize(text), ns = amounts(v), patch = {};
        if (!ns.length)
            return patch;
        if (NEG.test(v) && ns.length >= 2) {
            patch[LAST.test(v) && !CURRENT.test(v) ? 'previous' : 'current'] = ns.at(-1);
            return patch;
        }
        if (ns.length === 2 && LAST.test(v) && CURRENT.test(v)) {
            patch.previous = ns[0];
            patch.current = ns[1];
            if (v.search(CURRENT) < v.search(LAST)) {
                patch.previous = ns[1];
                patch.current = ns[0];
            }
        }
        else if (ns.length === 1) {
            if (LAST.test(v) && !CURRENT.test(v))
                patch.previous = ns[0];
            else if (CURRENT.test(v) && !LAST.test(v))
                patch.current = ns[0];
            else if (stage === 'previous' || stage === 'current')
                patch[stage] = ns[0];
        }
        return patch;
    }
    function intent(text) {
        const s = normalize(text);
        if (/electric|power bill|current bill|meter|కరెంట్|విద్యుత్|బిల్లు|बिजली|बिल/u.test(s))
            return 'electricity';
        if (/water|garbage|road|నీళ్లు|చెత్త|पानी/u.test(s))
            return 'infrastructure';
        if (/certificate|సర్టిఫికెట్|प्रमाण/u.test(s))
            return 'certificates';
        if (/pension|scheme|పెన్షన్|पेंशन/u.test(s))
            return 'welfare';
        return 'unknown';
    }
    function provider(text) {
        const s = normalize(text).replace(/[^a-z\u0900-\u097f\u0c00-\u0c7f]/g, '');
        if (/apepdcl|easternpower|తూర్పు|ఏపీఈపీడీసీఎల్|ఏపీఈపీడీసిఎల్|ఎపిఇపిడిసిఎల్|एपीईपीडीसीएल/u.test(s))
            return 'APEPDCL';
        if (/apspdcl|southernpower|ఏపీఎస్పీడీసీఎల్|एपीएसपीडीसीएल/u.test(s))
            return 'APSPDCL';
        if (/unknown|dontknow|idontknow|తెలియదు|पतानहीं/u.test(s))
            return 'Unknown';
        return text.trim().slice(0, 100);
    }
    const routes = {
        APEPDCL: { name: 'Andhra Pradesh Eastern Power Distribution Company Limited', url: 'https://www.apeasternpower.com/', phone: '1912', status: 'https://www.apeasternpower.com/customersComplaintStatus', source: 'https://www.apeasternpower.com/contact' },
        APSPDCL: { name: 'Andhra Pradesh Southern Power Distribution Company Limited', url: 'https://www.apspdcl.in/', phone: '1912', source: 'https://www.apspdcl.in/' }
    };
    function makeCase(sample = false) { return { stage: sample ? 'evidence' : 'home', sample, previous: null, current: null, place: sample ? 'Kakinada, Andhra Pradesh' : '', provider: sample ? 'APEPDCL' : '', reason: '', initial: '', service: '', name: '', contact: '', detailsAsked: false, reported: {}, confirmed: false }; }
    function next(s) {
        if (s.previous === null)
            return 'previous';
        if (s.current === null)
            return 'current';
        if (!s.place)
            return 'place';
        if (!s.provider)
            return 'provider';
        if (!s.reason)
            return 'reason';
        return 'confirm';
    }
    function receive(s, raw) {
        const text = normalize(raw).trim();
        if (!text)
            return { key: 'retry', failed: true };
        const old = s.stage;
        if (old === 'home') {
            if (intent(text) !== 'electricity')
                return { key: 'unsupported', failed: true };
            s.initial = raw.trim().slice(0, 500);
            const p = billUpdate(raw, 'evidence');
            Object.assign(s, p);
            s.stage = Object.keys(p).length ? next(s) : 'evidence';
            return { key: s.stage };
        }
        if (['evidence', 'previous', 'current'].includes(old)) {
            const p = billUpdate(text, old);
            if (!Object.keys(p).length) {
                s.stage = old === 'evidence' ? 'previous' : old;
                return { key: s.stage, failed: true };
            }
            Object.assign(s, p);
            s.stage = next(s);
            return { key: s.stage };
        }
        if (old === 'place') {
            s.place = raw.trim().slice(0, 180);
            s.stage = next(s);
            return { key: s.stage };
        }
        if (old === 'provider') {
            s.provider = provider(raw);
            s.stage = next(s);
            return { key: s.stage };
        }
        if (old === 'reason') {
            s.reason = raw.trim().slice(0, 500);
            s.stage = 'confirm';
            return { key: 'confirm' };
        }
        if (['service', 'name', 'contact'].includes(old)) {
            if (skip(text))
                s[old] = '';
            else if (old === 'service' || old === 'contact') {
                const digits = text.replace(/[^0-9]/g, '');
                if (digits.length < 4 || digits.length > 25)
                    return { key: old, failed: true };
                s[old] = digits;
            }
            else
                s.name = raw.trim().slice(0, 120);
            s.stage = old === 'service' ? 'name' : old === 'name' ? 'contact' : 'review';
            return { key: s.stage };
        }
        if (['confirm', 'prepare', 'review', 'done'].includes(old)) {
            if (/^(?:add details|personal details|వివరాలు చేర్చు(?:ండి)?|వ్యక్తిగత వివరాలు|विवरण जोड़ें)$/u.test(text) && old === 'review' && !s.sample) {
                s.stage = 'service';
                return { key: 'service' };
            }
            const p = billUpdate(text, old);
            if (Object.keys(p).length) {
                Object.assign(s, p);
                s.confirmed = false;
                s.stage = 'confirm';
                return { key: 'confirm' };
            }
            if (YES.test(text) && !NO.test(text)) {
                if (old === 'confirm') {
                    s.confirmed = true;
                    s.stage = 'prepare';
                    return { key: 'prepare' };
                }
                if (old === 'prepare') {
                    s.stage = 'review';
                    return { key: 'review' };
                }
                if (old === 'review') {
                    s.stage = 'done';
                    return { key: 'done' };
                }
                return { key: 'done' };
            }
            if (NO.test(text))
                return { key: old === 'prepare' ? 'cancel' : 'correct' };
            return { key: 'correct', failed: true };
        }
        return { key: 'retry', failed: true };
    }
    function money(n) { return n === null ? '—' : '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 }); }
    function skip(text) { return /^(?:skip|unknown|i don['’]?t know|don['’]?t know|తెలియదు|వద్దు|దాటవేయండి|पता नहीं|छोड़ें|नहीं पता)[.!। ]*$/iu.test(normalize(text).trim()); }
    function englishPlace(place) {
        const n = normalize(place).replace(/[\s,]/g, '');
        if (/^(?:ఆంధ్రప్రదేశ్)?కాకినాడ(?:ఆంధ్రప్రదేశ్)?$/u.test(n) || /^(?:andhrapradesh)?kakinada(?:andhrapradesh)?$/u.test(n))
            return 'Kakinada, Andhra Pradesh';
        if (/^(?:తెలంగాణ)?హైదరాబాద్(?:తెలంగాణ)?$/u.test(n) || /^(?:telangana)?hyderabad(?:telangana)?$/u.test(n))
            return 'Hyderabad, Telangana';
        return place;
    }
    function reasonText(s) { return skip(s.reason) ? '' : s.reason.trim(); }
    function grievance(s) {
        const p = money(s.previous), c = money(s.current), diff = money(s.current - s.previous);
        const header = s.sample ? 'FICTIONAL DEMONSTRATION — DO NOT SUBMIT\n\n' : '';
        const teHeader = s.sample ? 'ఊహాత్మక నమూనా — సమర్పించవద్దు\n\n' : '';
        const hiHeader = s.sample ? 'काल्पनिक नमूना — जमा न करें\n\n' : '';
        const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date());
        const reason = reasonText(s), unchanged = /usage is unchanged|same usage|no extra|ఎప్పటిలాగే|వాడకం మారలేదు|पहले जैसा|खपत नहीं बदली/iu.test(reason);
        const enReason = unchanged ? 'My reported electricity usage has not changed.' : reason ? `Citizen statement (as provided): ${reason}` : '';
        const teReason = unchanged ? 'నా విద్యుత్ వినియోగం మారలేదు.' : reason ? `నా మాటల్లో సమస్య: ${reason}` : '';
        const hiReason = unchanged ? 'मेरी बिजली की खपत नहीं बदली है।' : reason ? `मेरे शब्दों में समस्या: ${reason}` : '';
        const utility = s.provider === 'Unknown' ? 'Electricity distribution utility (confirm name)' : s.provider;
        const en = `Date: ${date}\nTo: The Billing Grievance Officer, ${utility}\nLocality: ${englishPlace(s.place)}\nConsumer/service number: ${s.service || '[Complete before filing]'}\nName: ${s.name || '[Complete before filing]'}\nContact: ${s.contact || '[Complete before filing]'}\n\nSubject: Request for verification of electricity bill\n\nDear Sir/Madam,\n\nMy reported electricity bill was ${p} last month and ${c} this month (change: ${diff}). ${enReason ? enReason + ' ' : ''}I request verification of the meter reading, consumption and applicable billing charges, and correction of any confirmed discrepancy. Please inform me of the outcome and next steps.\n\nSupporting documents, if available: latest and previous bills, meter readings and payment receipts.\n\nYours faithfully,\n${s.name || '[Name / signature]'}`;
        const te = `తేదీ: ${date}\nకు: విద్యుత్ బిల్లుల ఫిర్యాదుల అధికారి, ${s.provider}\nప్రాంతం: ${s.place}\nవినియోగదారు సంఖ్య: ${s.service || '[నమోదు చేయండి]'}\nపేరు: ${s.name || '[నమోదు చేయండి]'}\nసంప్రదింపు: ${s.contact || '[నమోదు చేయండి]'}\n\nవిషయం: విద్యుత్ బిల్లు పరిశీలనకు అభ్యర్థన\n\nమహోదయా,\n\nగత నెల బిల్లు ${p}, ఈ నెల బిల్లు ${c} అని తెలియజేస్తున్నాను. ${teReason ? teReason + ' ' : ''}మీటర్ రీడింగ్, వినియోగం మరియు బిల్లులోని ఛార్జీలను పరిశీలించి, తప్పులు నిర్ధారణ అయితే సరిచేయవలసిందిగా కోరుతున్నాను. పరిశీలన ఫలితాన్ని తెలియజేయండి.\n\nజతపత్రాలు: అందుబాటులో ఉంటే గత మరియు ప్రస్తుత బిల్లులు, మీటర్ రీడింగులు, రసీదులు.\n\nభవదీయులు,\n${s.name || '[పేరు / సంతకం]'}`;
        const hi = `दिनांक: ${date}\nसेवा में: बिजली बिल शिकायत अधिकारी, ${s.provider}\nक्षेत्र: ${s.place}\nउपभोक्ता संख्या: ${s.service || '[भरें]'}\nनाम: ${s.name || '[भरें]'}\nसंपर्क: ${s.contact || '[भरें]'}\n\nविषय: बिजली बिल की जाँच हेतु अनुरोध\n\nमहोदय/महोदया,\n\nपिछले महीने का बिल ${p} और इस महीने का बिल ${c} है। ${hiReason ? hiReason + ' ' : ''}मीटर रीडिंग, खपत और बिल शुल्क की जाँच करें। कोई त्रुटि प्रमाणित हो तो उसे सुधारें और परिणाम बताएं।\n\nसंलग्नक: उपलब्ध होने पर पिछले और वर्तमान बिल, मीटर रीडिंग और रसीदें।\n\nभवदीय,\n${s.name || '[नाम / हस्ताक्षर]'}`;
        return { en: header + en, te: teHeader + te, hi: hiHeader + hi };
    }
    function extractBill(text) {
        const t = normalize(text), p = provider(text);
        const m = t.match(/(?:total\s+amount\s+due|amount\s+due|net\s+payable|total\s+payable|bill\s+amount)\s*[:=]?\s*(?:rs\.?|₹|inr)?\s*([0-9]+(?:\.[0-9]{1,2})?)/i);
        const n = t.match(/(?:consumer|service|usc)\s*(?:no\.?|number|#)?\s*[:=]?\s*([0-9]{5,25})/i);
        return { provider: Object.hasOwn(routes, p) ? p : null, current: m ? Number(m[1]) : null, service: n ? n[1] : null };
    }
    function summary(s, lang) {
        const p = s.previous, c = s.current;
        if (lang === 'te')
            return `గత నెల బిల్లు ${p} రూపాయలు. ఈ నెల బిల్లు ${c} రూపాయలు. ప్రాంతం ${s.place}. విద్యుత్ సంస్థ ${s.provider}.`;
        if (lang === 'hi')
            return `पिछले महीने का बिल ${p} रुपये। इस महीने का बिल ${c} रुपये। क्षेत्र ${s.place}। कंपनी ${s.provider}।`;
        return `Last month's bill was ${p} rupees. This month's bill is ${c} rupees. Locality ${s.place}. Utility ${s.provider}.`;
    }
    const api = { messages, locales, amounts, billUpdate, intent, provider, routes, makeCase, next, receive, money, grievance, summary, englishPlace, extractBill, skip };
    if (typeof module !== 'undefined' && module.exports)
        module.exports = api;
    else
        root.Civic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
