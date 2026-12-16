import { Router } from 'express';
import { pool } from '../config/db';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM categories ORDER BY id ASC');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
});

router.put('/', async (req, res, next) => {
  try {
    const categories = Array.isArray(req.body) ? req.body : [];
    const results = [];
    for (const cat of categories) {
      const { rows } = await pool.query(
        `INSERT INTO categories (title, description, image, item_count)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (title) DO UPDATE
         SET description = EXCLUDED.description, image = EXCLUDED.image, item_count = EXCLUDED.item_count
         RETURNING *`,
        [cat.title, cat.description || '', cat.image || '', cat.itemCount || 0]
      );
      results.push(rows[0]);
    }
    res.json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
});

export default router;
