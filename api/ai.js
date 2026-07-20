export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, response_json_schema, messages, model = 'claude-haiku-4-5-20251001' } = req.body;

  if (!prompt && !messages) {
    return res.status(400).json({ error: 'prompt or messages required' });
  }

  const systemPrompt = response_json_schema
    ? 'You are an expert sports physiotherapist. Respond with valid JSON only. No markdown, no code blocks, no explanation. Just the raw JSON object matching the schema exactly.'
    : 'You are AthleteRx AI, an expert sports physiotherapist and strength & conditioning coach. Give clear, practical, evidence-based advice.';

  const userMessages = messages || [{ role: 'user', content: prompt }];

  // ─── Try Grok first ─────────────────────────────────────────
  if (process.env.XAI_API_KEY) {
    try {
      const grokMessages = [
        { role: 'system', content: systemPrompt },
        ...userMessages,
      ];

      const response = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.XAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'grok-3-mini',
          max_tokens: 16000,
          messages: grokMessages,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.choices[0]?.message?.content || '';
        return res.status(200).json({ result: parseResult(text, response_json_schema), provider: 'grok' });
      }

      const err = await response.json();
      console.warn('Grok failed, falling back to Claude:', err.error?.message);
    } catch (e) {
      console.warn('Grok error, falling back to Claude:', e.message);
    }
  }

  // ─── Fall back to Claude ─────────────────────────────────────
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model,
          max_tokens: 16000,
          system: systemPrompt,
          messages: userMessages,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content[0]?.text || '';
        return res.status(200).json({ result: parseResult(text, response_json_schema), provider: 'claude' });
      }

      const err = await response.json();
      throw new Error(err.error?.message || 'Claude API error');
    } catch (e) {
      console.error('Claude error:', e.message);
      return res.status(500).json({ error: 'Both Grok and Claude failed: ' + e.message });
    }
  }

  return res.status(500).json({ error: 'No AI API key configured. Add GROK_API_KEY or ANTHROPIC_API_KEY to Vercel environment variables.' });
}

function parseResult(text, response_json_schema) {
  if (!response_json_schema) return text;
  let clean = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  const firstBrace = clean.indexOf('{');
  const lastBrace = clean.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) {
    clean = clean.substring(firstBrace, lastBrace + 1);
  }
  return JSON.parse(clean);
}
