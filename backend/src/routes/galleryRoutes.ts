import { Router } from 'express';
import { pool } from '../config/db';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM gallery ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, category, image } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO gallery (title, category, image) VALUES ($1, $2, $3) RETURNING *',
      [title, category, image]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { title, category, image } = req.body;
    const numericId = Number(req.params.id);

    if (Number.isInteger(numericId) && numericId > 0) {
      const { rows } = await pool.query(
        'UPDATE gallery SET title = $1, category = $2, image = $3 WHERE id = $4 RETURNING *',
        [title, category, image, numericId]
      );
      if (rows[0]) {
        res.json({ success: true, data: rows[0] });
        return;
      }
    }

    const { rows } = await pool.query(
      'INSERT INTO gallery (title, category, image) VALUES ($1, $2, $3) RETURNING *',
      [title, category, image]
    );
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await pool.query('DELETE FROM gallery WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Gallery item deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
