import { Router } from 'express';
import { pool } from '../config/db';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM testimonials ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, location, rating, quote } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO testimonials (name, location, rating, quote) VALUES ($1, $2, $3, $4) RETURNING *',
      [name || null, location || null, rating || null, quote]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await pool.query('DELETE FROM testimonials WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
