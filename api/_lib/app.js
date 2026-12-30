import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { ensureDb } from './db.js';
import publicApiRouter from './routes/publicApi.js';
import adminApiRouter from './routes/adminApi.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  app.use(cors({ origin: true, credentials: true }));
  app.use(compression());
  app.use(express.json({ limit: '4mb' }));

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 600,
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.use('/api', apiLimiter, async (req, _res, next) => {
    try {
      const { mode } = await ensureDb();
      req.storageMode = mode;
      next();
    } catch (err) {
      next(err);
    }
  });

  app.use('/api/admin', adminApiRouter);
  app.use('/api', publicApiRouter);

  app.use((err, _req, res, _next) => {
    console.error('API Error:', err);
    res.status(err.status || 500).json({
      message: err.message || 'Internal server error',
    });
  });

  return app;
}
