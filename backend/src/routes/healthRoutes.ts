import { Router } from 'express';
import { pool } from '../config/db';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS server_time');
    res.json({
      success: true,
      service: 'Sri Sai Fresh Foods API',
      postgresConnected: true,
      serverTime: result.rows[0]?.server_time,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      service: 'Sri Sai Fresh Foods API',
      postgresConnected: false,
      message: err instanceof Error ? err.message : 'Database connection failed',
    });
  }
});

export default router;
