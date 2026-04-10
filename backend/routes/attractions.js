const express = require('express');
const router = express.Router();
const db = require('../config/database');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'zhongzhou_dream_jwt_secret_key_2024';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    req.userId = null;
    return next();
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    req.userId = null;
    next();
  }
};

router.get('/list', async (req, res) => {
  try {
    const { lang = 'zh' } = req.query;
    const [rows] = await db.query(
      'SELECT id, name_zh, name_en, description_zh, description_en, image_url, map_x, map_y FROM attractions ORDER BY sort_order'
    );
    
    const attractions = rows.map(item => ({
      id: item.id,
      name: lang === 'en' ? item.name_en : item.name_zh,
      description: lang === 'en' ? item.description_en : item.description_zh,
      image_url: item.image_url,
      map_x: parseFloat(item.map_x),
      map_y: parseFloat(item.map_y)
    }));
    
    res.json({ success: true, data: attractions });
  } catch (error) {
    console.error('获取景点列表错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { lang = 'zh' } = req.query;
    
    const [rows] = await db.query(
      'SELECT id, name_zh, name_en, description_zh, description_en, image_url, map_x, map_y FROM attractions WHERE id = ?',
      [id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: '景点不存在' });
    }

    const item = rows[0];
    const attraction = {
      id: item.id,
      name: lang === 'en' ? item.name_en : item.name_zh,
      description: lang === 'en' ? item.description_en : item.description_zh,
      image_url: item.image_url,
      map_x: parseFloat(item.map_x),
      map_y: parseFloat(item.map_y)
    };

    if (req.userId) {
      await db.query(
        'INSERT INTO browse_history (user_id, attraction_id) VALUES (?, ?)',
        [req.userId, id]
      );
    }

    res.json({ success: true, data: attraction });
  } catch (error) {
    console.error('获取景点详情错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

module.exports = router;
