// Minimal Express forwarder for Meta Conversions API
import express from 'express';

const app = express();
app.use(express.json({ limit: '500kb' }));

const PIXEL_ID = process.env.PIXEL_ID;
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const GRAPH_API_VERSION = process.env.GRAPH_API_VERSION || 'v18.0';

if (!PIXEL_ID || !ACCESS_TOKEN) {
  console.error('PIXEL_ID and ACCESS_TOKEN must be set as environment variables');
  process.exit(1);
}

app.get('/', (req, res) => res.send('capi-forwarder alive'));

app.post('/capi', async (req, res) => {
  try {
    const payload = req.body;
    if (!payload || !payload.data) return res.status(400).json({ error: 'invalid payload, missing data array' });

    const url = `https://graph.facebook.com/${GRAPH_API_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;

    const metaResp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const metaJson = await metaResp.json();
    const status = metaResp.ok ? 200 : 502;
    return res.status(status).json({ meta: metaJson });
  } catch (err) {
    console.error('Error forwarding to Meta:', err);
    return res.status(500).json({ error: 'server error', details: String(err) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`capi-forwarder listening on port ${PORT}`));
