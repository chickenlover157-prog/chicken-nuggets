export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: { message: 'Method not allowed' } });
    return;
  }

  const requiredKey = process.env.ACCESS_PASSWORD;
  if (requiredKey) {
    const provided = req.headers['x-access-key'];
    if (provided !== requiredKey) {
      res.status(401).json({ error: { message: 'Invalid or missing access key' } });
      return;
    }
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: { message: 'Server is missing ANTHROPIC_API_KEY' } });
    return;
  }

  try {
    const { system, temperature, messages, model, max_tokens } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: { message: 'messages array is required' } });
      return;
    }

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: model || 'claude-sonnet-4-6',
        max_tokens: max_tokens || 1000,
        system: system || undefined,
        temperature: typeof temperature === 'number' ? temperature : undefined,
        messages
      })
    });

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(500).json({ error: { message: err.message || 'Unknown server error' } });
  }
}
