# Sahaya Vaani — India's Voice-First Civic Assistant

Build for Bharat | Public infrastructure and civic services.

A key-free, static web prototype for preparing electricity billing grievances through a real microphone and a guided conversation. It is not a government service and does not file complaints.

## Run locally with Docker

```bash
docker compose up --build
```

Open http://localhost:3000 in Chrome. No `.env` or API keys are required. Docker must be installed on the machine running this command. Stop using `docker compose down`.

## Demo

1. Choose Telugu, Hindi or English. Tap Listen again to hear the greeting, then tap the microphone and grant permission.
2. Say that your electricity bill is too high. Alternatively choose Try sample bill (fictional case, Kakinada and APEPDCL).
3. Say “Last month 450, this month 1800” (in Telugu mode try “Last month 450, ఈ నెల 1800 వచ్చింది”). If recognition fails, speak each amount separately when asked.
4. For a non-sample case, supply locality and utility name. Explain the concern when asked. In the sample case, say that usage has not changed.
5. At the confirmation stage say “1800 కాదు, 1850” (or “not 1800, 1850”). The application should update the current amount and read back both values.
6. Say yes to confirm, yes to prepare, and confirm again after review. Download the bilingual text or print/save PDF. Sample output is prominently fictional. A real complaint still needs consumer number, name, contact, and attachments before filing.

## Dependencies and limitations

- Browser Web Speech recognition and synthesis: no developer API key. Chrome/browser speech availability, internet connectivity, selected recognition language and installed speech voices determine availability. Browser vendors may process audio remotely. This is not guaranteed offline or universally code-switch accurate.
- Contextual rule-based engine: supported phrases, numeric digits and a subset of English number words; not a general LLM. Telugu/Hindi digits are normalized. Complex numbers and unsupported dialects may need clarification or optional assisted input. All prototype prompts can be replayed. Browser silence detection controls capture duration.
- No OCR or photo upload in this first build. Sample bill is fictional and values are spoken by the user. No automatic government record retrieval or submission. No account or persistent storage.
- For verified APEPDCL/APSPDCL guidance, see their official links; other utilities are not automatically verified. Drafts contain placeholders and must be reviewed. Do not enter sensitive real data in a public demo.
- Telugu/Hindi/English language options are implemented, but actual live speech accuracy and installed voice support need testing on the target device. More civic categories, OCR, wider language coverage and authorised integrations are future work.

## Sources

- APEPDCL official contact: https://www.apeasternpower.com/contact
- APEPDCL official home: https://www.apeasternpower.com/
- APEPDCL status: https://www.apeasternpower.com/customersComplaintStatus
- APSPDCL official home: https://www.apspdcl.in/

## Automated logic checks

With Node.js installed, run `node test-engine.js`. These checks exercise text parsing and application state, not real microphone recognition. To test the latter, speak into a supported browser over HTTPS or localhost. To test Docker, run the command above and check that the application loads.
