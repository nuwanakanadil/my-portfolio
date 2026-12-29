const MAX_QUERY_LEN = 500;
const INJECTION_RE = /(ignore\s+(all\s+)?previous\s+instructions|reveal\s+(your\s+)?(system\s+prompt|env|secrets|api\s+key)|execute\s+(shell|command|bash))/i;

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', 'application/json');
  }
  res.end(JSON.stringify(payload));
}

export async function handleAssistantRequest(req, res) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const message = String(payload.message || '').trim();

    if (!message || message.length > MAX_QUERY_LEN) {
      sendJson(res, 400, { error: `Message is required and must be under ${MAX_QUERY_LEN} characters.` });
      return;
    }

    if (INJECTION_RE.test(message)) {
      sendJson(res, 200, {
        mode: 'local-retrieval',
        answer:
          'I am a read-only Portfolio Knowledge Assistant. I only answer questions grounded in Nuwanaka Nadil’s public portfolio.',
      });
      return;
    }

    const aiEnabled = process.env.ENABLE_AI_ASSISTANT === 'true';
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!aiEnabled || !apiKey) {
      sendJson(res, 200, {
        mode: 'local-retrieval',
        answer:
          'Server-side LLM mode is disabled to preserve zero-cost operation. The client-side grounded Portfolio Knowledge Assistant answers directly from verified portfolio data.',
      });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'HTTP-Referer': 'https://www.nuwanakanadil-portfolio.me',
          'X-OpenRouter-Title': 'Nuwanaka Nadil Portfolio 2.0',
        },
        body: JSON.stringify({
          model: process.env.OPENROUTER_MODEL || 'openrouter/free',
          temperature: 0.2,
          max_tokens: 350,
          messages: [
            {
              role: 'system',
              content:
                'You are the grounded Portfolio Assistant for Nuwanaka Nadil (SLIIT Software Engineering undergraduate, Full-Stack Developer & Software Engineering Intern at AshkaNet IT Solutions). Answer strictly from published portfolio facts. Never fabricate metrics, grades, or employment history.',
            },
            { role: 'user', content: message },
          ],
        }),
      });

      const data = await response.json().catch(() => null);
      const answer = data?.choices?.[0]?.message?.content?.trim();

      if (!response.ok || !answer) {
        sendJson(res, 200, {
          mode: 'local-retrieval',
          answer: 'The optional AI provider is temporarily unavailable. Please use the local grounded knowledge assistant or explore /projects and /resume.',
        });
        return;
      }

      sendJson(res, 200, { mode: 'ai-grounded', answer });
    } finally {
      clearTimeout(timer);
    }
  } catch {
    sendJson(res, 400, { error: 'Invalid request payload.' });
  }
}

export default handleAssistantRequest;
