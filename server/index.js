
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

app.set('trust proxy', 1);

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST'],
  })
);

app.use(express.json({ limit: '16kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many contact requests. Please try again in 15 minutes.'
  }
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// API health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    resendConfigured: Boolean(process.env.RESEND_API_KEY)
  });
});

// Contact form API
app.post('/api/contact', contactLimiter, async (req, res) => {
  const name =
    typeof req.body?.name === 'string' ? req.body.name.trim() : '';

  const email =
    typeof req.body?.email === 'string' ? req.body.email.trim() : '';

  const message =
    typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'Name, email, and message are required.'
    });
  }

  if (name.length > 100) {
    return res.status(400).json({
      error: 'Name must be 100 characters or fewer.'
    });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({
      error: 'Please provide a valid email address.'
    });
  }

  if (message.length < 10 || message.length > 5000) {
    return res.status(400).json({
      error: 'Message must be between 10 and 5000 characters.'
    });
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn('[Contact] Resend API key is not configured.');

    return res.status(503).json({
      error: 'Email service is not configured yet.'
    });
  }

  try {
    const toEmail =
      process.env.CONTACT_TO_EMAIL || 'rijantamang306@gmail.com';

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject: `New Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      })
    });

    const resendResult = await resendResponse.json().catch(() => ({}));

    if (!resendResponse.ok) {
      console.error('[Contact] Resend API error:', {
        status: resendResponse.status,
        message: resendResult?.message || resendResult?.error || 'Unknown Resend error'
      });

      return res.status(502).json({
        error: 'The email service could not send your message. Please try again later.'
      });
    }

    console.log('[Contact] Email accepted by Resend:', resendResult?.id || 'sent');

    return res.status(200).json({
      ok: true,
      message: 'Inquiry sent successfully.'
    });

  } catch (err) {
    console.error('[Contact] Failed to send email through Resend:', err);

    return res.status(500).json({
      error: 'Failed to send message. Please try again later.'
    });
  }
});

// Serve React/Vite production build
app.use(express.static(distPath));

// React frontend fallback
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({
      error: 'API endpoint not found.'
    });
  }

  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next(err);
  });
});

// Error handler
app.use((err, _req, res, _next) => {
  if (err?.message === 'Not allowed by CORS') {
    return res.status(403).json({
      error: 'Origin not allowed.'
    });
  }

  console.error('[Server] Unhandled error:', err);

  return res.status(500).json({
    error: 'Internal server error.'
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Server] Portfolio running on port ${PORT}`);
});
