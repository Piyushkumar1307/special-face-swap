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

For local development, copy `.env.example` to `.env.local` and fill in the keys, then run `npm run dev`. Environment files are ignored by Git. Never put keys in browser code or version control.

## Deploy to Render

Create a Node web service using this repository. Set the build command to `npm run build` and the start command to `npm start`. In the service's Environment settings, add `PIAPI_API_KEY` and `OPENAI_API_KEY` as secrets. Optionally set `OPENAI_IMAGE_MODEL` to `gpt-image-2.5-flare`. Render supplies `PORT` automatically.

The web service is publicly reachable by default and does not include authentication or rate limiting. Protect it before sharing the URL if you need to control usage and API costs.

## Checks

```bash
bash scripts/build.sh
node scripts/validate-artifact.mjs
```
