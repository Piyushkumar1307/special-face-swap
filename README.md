# FaceFinish

Consent-first face swapping in three stages:

1. The browser reduces inputs to a 2048px maximum dimension and uploads them to the Worker.
2. The Worker creates and polls a PiAPI `Qubico/image-toolkit` `face-swap` task.
3. Only after PiAPI completes, the Worker retrieves the output and sends it to OpenAI Images for a conservative finishing pass. The raw PiAPI output is never sent to or rendered by the browser.

## Runtime configuration

Set these hosted environment values as secrets before use:

- `PIAPI_API_KEY`
- `OPENAI_API_KEY`
- `OPENAI_IMAGE_MODEL` (optional; defaults to `gpt-image-2.5-flare`)

Do not expose either API key in browser code, version control, or a local `.env` file. See `.env.example` for names only.

## Checks

```bash
bash scripts/build.sh
node scripts/validate-artifact.mjs
```
