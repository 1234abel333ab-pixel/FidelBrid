module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { messages } = req.body || {};
  if (!Array.isArray(messages) || !messages.length || messages.length > 14 || JSON.stringify(messages).length > 3000000)
    return res.status(400).json({ error: 'Bad request' });
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 2000, messages })
  });
  const data = await r.json();
  if (!r.ok) { console.error(data); return res.status(502).json({ error: 'Tutor unavailable' }); }
  res.json({ text: data.content.filter(c => c.type === 'text').map(c => c.text).join('') });
};
