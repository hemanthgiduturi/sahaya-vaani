# Sahaya Vaani — India's Voice-First Civic Assistant (V3.2.2)

Build for Bharat | Public infrastructure and civic services.

A static, key-free voice-first civic assistant with eight representative guided workflows across six categories. It prepares citizen documents and next-step guides; it is not a government service and does not file or resolve requests. Electricity billing is the most extensively tested workflow. Other services are curated examples, not complete national service coverage.

## Start the app

```bash
docker compose up --build
```

Open http://localhost:3000 in Chrome. No `.env`, environment variables or developer API keys are required. Stop with `docker compose down`. Static hosting over HTTPS (e.g. GitHub Pages) also works. An internet connection and a compatible browser speech service may be required for voice.

## Implemented civic services

Speak naturally in Telugu, Hindi or English. The engine matches a supported service using phrases and asks service-specific questions. The cards on the home screen are examples, not mandatory menus. After the questions, say yes to confirm, yes to prepare and yes to accept the review. Say change (or no) to select a numbered field to correct in the additional workflows. Free-text facts are retained as spoken rather than falsely translated. English and Telugu/Hindi documents are generated from templates.

| Category | Implemented example | Coverage and output |
|---|---|---|
| Infrastructure | High electricity bill | Existing bilingual complaint, known AP utilities |
| Infrastructure | Municipal water, garbage, pothole or streetlight | Complaint draft; AP urban CDMA link when AP is specified |
| Certificates | Income certificate | Readiness guide; AP Seva / revenue sources for AP |
| Welfare | Old-age pension | Preliminary national 60+ and BPL screen; other criteria and state rules must be verified; NTR Bharosa link for AP |
| Property / land | Land record request | Readiness guide; AP MeeBhoomi source for AP, no title change |
| Identity / transport | Voter address update | ECI Form 8 guidance for registered voters; check Form 6 if unregistered |
| Public rights | RTI request | Draft for existing records, no verified PIO assignment; central portal links only when user identifies a central authority |

Try these requests: “మా వీధిలో నీళ్లు రావడం లేదు”, “ఆదాయ ధృవీకరణ పత్రం కావాలి”, “వృద్ధాప్య పింఛను కావాలి”, “భూమి రికార్డులు కావాలి”, “నా ఓటర్ కార్డులో అడ్రస్ మార్చాలి”, “మా ఊరిలో రోడ్డు పనులకు ఎంత డబ్బు ఖర్చు చేశారో తెలుసుకోవాలి”. Follow the prompts with fictional details. For locations outside Andhra Pradesh, no AP-specific portal link is supplied. For municipal services verify whether the locality is urban or rural before using CDMA. For RTI verify the listed central authority or state-specific procedure. Do not treat an old-age pension screen as a final eligibility decision. No exact fees, processing times or approval predictions are guessed. No official form prefill or live government status API is implemented.

## Electricity demo flow

1. Choose Telugu, Hindi or English. Tap Replay to hear the greeting. Tap the microphone and allow permission. Optionally enable auto-listen, which listens after each spoken reply and can be stopped at any time. It stops after speech errors, on navigation away and at the final action stage.
2. Say that the electricity bill is unusually high, or select **Try sample bill** for a fictional case (Kakinada / APEPDCL). Use fictional or redacted data in public demos.
3. Say “Last month 450, this month 1800” or “లాస్ట్ మంత్ 450 ఈనెల 1800 వచ్చింది”. If the browser mishears numbers, speak them separately when asked.
4. For a real case, supply locality and utility name. Say what you know about usage, or say “I don't know”. The app omits that response from the formal letter. APEPDCL Telugu/Hindi variants are normalised.
5. When asked to confirm, say “1800 కాదు, 1850” or “not 1800, 1850”. Check the corrected current amount and ₹1,400 difference. Say yes to confirm, yes to prepare, then confirm the review.
6. For a non-sample case, optionally say “add details” at review (or use the optional button) and speak service number, name and contact. Say skip to leave any field blank. Review carefully: omitted personal details remain visibly incomplete. Export a bilingual text letter or use the print/save PDF option (separate English and regional-language pages). No complaint is sent.
7. The Action Pack contains links for recognised utilities, a preparation checklist and an honest prepared/not-submitted status. The citizen must complete any missing details and verify official requirements before filing.

## Optional photo reading

Use **Show bill photo** and choose an image, then **Read photo**. Tesseract.js 5.1.1 loads on demand from jsDelivr and downloads its recognition assets. OCR runs in the browser, targets English printed text, and proposes the current amount, known utility and service number when identifiable. Candidates are never silently applied: check the bill and speak confirmed details. Photos and extracted text remain in the app session; remove them using Remove photo. Use fictional or redacted images. Third-party recognition software is a dependency; if it fails, continue with voice or sample mode. OCR accuracy on actual bills is not guaranteed.

## Dependencies and limitations

- Browser Web Speech recognition and synthesis: no developer API key. Support, installed voices, network access, accents and code-switching accuracy vary. Browser vendors may process audio remotely; not guaranteed offline. Browser silence detection controls capture duration. Auto-listen is opt-in and browser-dependent; manual microphone is always available.
- Rule-based contextual engine: no LLM and no claim of universal dialect comprehension. Supports selected phrases, numeric digits and some English number words. Optional assisted input is clearly labelled, not a simulated voice result.
- Tesseract.js optional OCR: https://github.com/naptha/tesseract.js (Apache-2.0). No per-request developer API charge in this design, but first-use downloads and CDN availability matter. No image upload to an application backend; third-party software is loaded only after the citizen requests OCR. Use redacted data.
- No automatic government submission, tracking API, verified tariff calculation, account or persistent case storage. Official links do not guarantee resolution. Unknown utilities are not guessed. English locality mapping covers selected known names; unknown names and free-form statements are retained as provided rather than fabricated translations. Names and digits require citizen review.
- V1 was tested on a Samsung Galaxy A15 with Telugu input, three-language spoken output, grievance correction and export. V2 has automated engine and browser UI checks; live device recognition, OCR and auto-listening require separate verification.

## Official utility sources (confirm current instructions before filing)

- APEPDCL official contact: https://www.apeasternpower.com/contact
- APEPDCL official home: https://www.apeasternpower.com/
- APEPDCL status: https://www.apeasternpower.com/customersComplaintStatus
- APSPDCL official home: https://www.apspdcl.in/

## Additional official sources (reviewed 29 November 2026)

- AP CDMA municipal grievances: https://cdma.ap.gov.in/services/grievances/
- AP Seva: https://apseva.ap.gov.in/ and AP district revenue services: https://guntur.ap.gov.in/service/revenue-services/
- National scheme discovery: https://www.myscheme.gov.in/search/ministry/Ministry%20Of%20Rural%20Development ; 2026 NSAP continuation and scheme renaming: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323266&lang=1&reg=3
- AP NTR Bharosa: https://sspensions.ap.gov.in/SSP/Home/About
- AP land records: https://tirupati.ap.gov.in/service/land-records/ and https://meebhoomi.ap.gov.in/
- ECI Form 8 guidance: https://www.eci.gov.in/faq/en/how-to-register/
- Central RTI portal scope: https://rtionline.gov.in/faq.php

Sources are curated references, not integrated APIs; availability and procedures may change. Confirm current rules locally. OCR is still limited to electricity bills.

## Automated tests

Run `node test-engine.js` (Node.js required for tests only). Test parsing, state transitions, utility aliases, corrected amounts, OCR candidate parsing and optional details. A GitHub Actions workflow can run these checks plus Docker Compose startup and HTTP smoke tests. Neither text tests nor mocked browser tests establish real speech/OCR accuracy. Test the live app separately on a supported device.

V3 adds automated logic tests for the six added workflows, field corrections, official-link jurisdiction gating, pension screening and the existing electricity path. All seven paths also passed a Chromium mobile-viewport test using assisted text input, document downloads and print layout checks. This does not verify actual microphone accuracy, OCR or Docker startup.

## V3.1 conversational refinement (historical)

All seven existing workflows retain their state machines, documents and service references. The spoken prompts now use everyday Telugu, Hindi and English, with service-specific openings, targeted clarification, contextual bill readback and a more natural speaking pace. The app prefers matching browser voices advertised as natural or neural, where available. This is still rule-based dialogue and browser text-to-speech, not a generative speech-to-speech model or guaranteed expressive voice. Voice quality depends on the browser and installed voices. No new API keys or dependencies are required.

Run `node test-engine.js` for engine and conversational regression checks. Real microphone and speech playback need device verification.

## V3.2 — Speak like a neighbour. Understand like an intelligent assistant. Document like a professional.

The final Round 2 candidate adds conservative intent/field extraction from initial utterances, natural polite yes/no answers, affected-household corrections, confirmed switching to a new case, shorter confirmation for the non-electricity flows, and a distinct interrupted-pension request workflow. It retains the original new-pension screening and electricity complaint flow. Voter relocation collects the new locality once. Known place names are normalized in English documents; other free text is preserved, not silently translated. The assistant does not infer the reason a pension stopped, submit an application, or promise approval.

The implementation is rule-based and handles selected phrasing rather than unrestricted natural language. It is not an LLM or Instinct-style neural speech engine. Voice quality and network availability depend on the browser. The full six master dialogues are target designs, not all implemented verbatim; income amount reasoning, complete form-filling guidance, live status lookup and advanced speech synthesis are future work.

Run `node test-engine.js` for regression checks. To verify Docker, run `docker compose up --build` and open http://localhost:3000. The optional GitHub Actions workflow checks Docker startup and assets on GitHub-hosted runners without secrets. Actual phone microphone playback and Docker must be verified separately.

## V3.2.1 — reliability patch

Confirmed switching also works during field collection, not only at review or completion. Cancelling a switch retains the case and resumes the pending field. Changing display language during a pending switch preserves the confirmation prompt. An English phrase such as “my pension has not been paid” routes to interruption assistance; a negative response to whether an official explained the reason is treated as unknown, not as a diagnosis. No new dependencies or keys.
 A status-only pension enquiry explicitly discloses that live status lookup is unavailable, rather than initiating a new-pension screen.

## V3.2.2 — spoken correction hotfix
Handles Telugu spoken field numbers, singular household wording, mixed-digit corrections, and generic new-case requests. Asks for clarification when a household count is transcribed as years. Browser speech recognition itself is unchanged.
