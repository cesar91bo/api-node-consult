// src/routes/productos.routes.js
import { Router } from 'express';
import { poolPromise, sql } from '../db.js';  // <-- usar este sql

const router = Router();

// IMPORTANTE: primero la ruta de nombre para no chocar con :id
router.get('/nombre/:desc', async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('desc', sql.VarChar, `%${req.params.desc}%`)
      .query('SELECT TOP (1000) * FROM dbo.Productos WHERE DescCorta LIKE @desc');
    res.json(result.recordset);
  } catch (err) {
    console.error('Error GET producto por nombre:', err);
    res.status(500).json({ message: 'Error al buscar producto' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query('SELECT TOP (1000) * FROM dbo.Productos WHERE IdProducto = @id');
    if (result.recordset.length === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(result.recordset[0]);
  } catch (err) {
    console.error('Error GET producto por ID:', err);
    res.status(500).json({ message: 'Error al obtener producto' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query('SELECT TOP (1000) * FROM dbo.Productos');
    res.json(result.recordset);
  } catch (err) {
    console.error('Error GET productos:', err);
    res.status(500).json({ message: 'Error al obtener productos' });
  }
});

export default router;
