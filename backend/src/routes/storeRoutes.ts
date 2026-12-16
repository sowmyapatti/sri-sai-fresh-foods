import { Router } from 'express';
import { pool } from '../config/db';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM store_settings LIMIT 1');
    res.json({ success: true, data: rows[0] || null });
  } catch (err) {
    next(err);
  }
});

router.put('/', async (req, res, next) => {
  try {
    const { id, settings } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO store_settings (id, settings)
       VALUES ($1, $2)
       ON CONFLICT (id) DO UPDATE SET settings = EXCLUDED.settings
       RETURNING *`,
      [id || 1, JSON.stringify(settings || req.body)]
    );
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

export default router;
