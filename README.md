# capi-forwarder

Minimal Conversions API forwarder built for easy deployment on Render.

## Quick start

1. Set environment variables on your host: `PIXEL_ID`, `ACCESS_TOKEN`.
2. Deploy the repo to your host (Render recommended).
3. Send POST requests to `/capi` with the event JSON.

## Test with curl

curl -X POST https://your-app.onrender.com/capi \
  -H "Content-Type: application/json" \
  -d '{"data":[{"event_name":"Purchase","event_time":1764612139,"action_source":"website","user_data":{"em":["7b17fb0b..."]},"custom_data":{"currency":"USD","value":"142.52"}}]}'

