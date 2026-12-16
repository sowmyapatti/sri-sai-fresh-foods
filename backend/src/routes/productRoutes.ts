import { Router } from 'express';
import { pool } from '../config/db';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, slug, category, description, image, variants, ingredients, storage_info, published } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO products (name, slug, category, description, image, variants, ingredients, storage_info, published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [name, slug, category, description, image, JSON.stringify(variants || []), ingredients || '', storage_info || '', published ?? true]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { name, slug, category, description, image, variants, ingredients, storage_info, published } = req.body;
    const numericId = Number(req.params.id);

    if (Number.isInteger(numericId) && numericId > 0) {
      const { rows } = await pool.query(
        `UPDATE products
         SET name = $1, slug = $2, category = $3, description = $4, image = $5,
             variants = $6, ingredients = $7, storage_info = $8, published = $9
         WHERE id = $10
         RETURNING *`,
        [name, slug, category, description, image, JSON.stringify(variants || []), ingredients || '', storage_info || '', published ?? true, numericId]
      );
      if (rows[0]) {
        res.json({ success: true, data: rows[0] });
        return;
      }
    }

    const { rows: existing } = await pool.query('SELECT id FROM products WHERE slug = $1 LIMIT 1', [slug]);
    if (existing[0]) {
      const { rows } = await pool.query(
        `UPDATE products
         SET name = $1, category = $2, description = $3, image = $4,
             variants = $5, ingredients = $6, storage_info = $7, published = $8
         WHERE id = $9
         RETURNING *`,
        [name, category, description, image, JSON.stringify(variants || []), ingredients || '', storage_info || '', published ?? true, existing[0].id]
      );
      res.json({ success: true, data: rows[0] });
      return;
    }

    const { rows } = await pool.query(
      `INSERT INTO products (name, slug, category, description, image, variants, ingredients, storage_info, published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [name, slug, category, description, image, JSON.stringify(variants || []), ingredients || '', storage_info || '', published ?? true]
    );
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
