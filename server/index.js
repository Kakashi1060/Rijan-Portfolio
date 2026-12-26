
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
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

function createTransporter() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: SMTP_SECURE !== 'false',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });
}

// API health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    smtpConfigured: Boolean(
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    )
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

  const transporter = createTransporter();

  if (!transporter) {
    console.warn('[Contact] SMTP is not configured.');

    return res.status(503).json({
      error: 'Email service is not configured yet. Please reach out directly via email or WhatsApp.'
    });
  }

  try {
    const toEmail =
      process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email,
      subject: `New Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    });

    return res.status(200).json({
      ok: true,
      message: 'Inquiry sent successfully.'
    });

  } catch (err) {
    console.error('[Contact] Failed to send email:', err);

    return res.status(500).json({
      error: 'Failed to send message. Please try again later.'
    });
  }
});

// Serve React/Vite production build
app.use(express.static(distPath));

// React frontend fallback (Express 5)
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
