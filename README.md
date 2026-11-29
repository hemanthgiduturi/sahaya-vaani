# Sahaya Vaani — India's Voice-First Civic Assistant (V2)

Build for Bharat | Public infrastructure and civic services.

A static, key-free prototype for preparing electricity billing grievances through real microphone input and a guided conversation. It is not a government service and does not submit or resolve complaints. Other civic workflows are future scope.

## Start the app

```bash
docker compose up --build
```

Open http://localhost:3000 in Chrome. No `.env`, environment variables or developer API keys are required. Stop with `docker compose down`. Static hosting over HTTPS (e.g. GitHub Pages) also works. An internet connection and a compatible browser speech service may be required for voice.

## Demo flow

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

## Automated tests

Run `node test-engine.js` (Node.js required for tests only). Test parsing, state transitions, utility aliases, corrected amounts, OCR candidate parsing and optional details. A GitHub Actions workflow can run these checks plus Docker Compose startup and HTTP smoke tests. Neither text tests nor mocked browser tests establish real speech/OCR accuracy. Test the live app separately on a supported device.
