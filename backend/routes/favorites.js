const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'zhongzhou_dream_jwt_secret_key_2024';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, message: '请先登录' });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'token无效' });
  }
};

router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { attractionId } = req.body;
    
    if (!attractionId) {
      return res.status(400).json({ success: false, message: '缺少景点ID' });
    }

    await db.query(
      'INSERT IGNORE INTO favorites (user_id, attraction_id) VALUES (?, ?)',
      [req.userId, attractionId]
    );
    
    res.json({ success: true, message: '收藏成功' });
  } catch (error) {
    console.error('收藏错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

router.delete('/remove', authMiddleware, async (req, res) => {
  try {
    const { attractionId } = req.body;
    
    await db.query(
      'DELETE FROM favorites WHERE user_id = ? AND attraction_id = ?',
      [req.userId, attractionId]
    );
    
    res.json({ success: true, message: '取消收藏成功' });
  } catch (error) {
    console.error('取消收藏错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const { lang = 'zh' } = req.query;
    
    const [rows] = await db.query(`
      SELECT a.id, a.name_zh, a.name_en, a.description_zh, a.description_en, a.image_url, f.created_at
      FROM favorites f
      JOIN attractions a ON f.attraction_id = a.id
      WHERE f.user_id = ?
      ORDER BY f.created_at DESC
    `, [req.userId]);
    
    const favorites = rows.map(item => ({
      id: item.id,
      name: lang === 'en' ? item.name_en : item.name_zh,
      description: lang === 'en' ? item.description_en : item.description_zh,
      image_url: item.image_url,
      created_at: item.created_at
    }));
    
    res.json({ success: true, data: favorites });
  } catch (error) {
    console.error('获取收藏列表错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

router.get('/check/:attractionId', authMiddleware, async (req, res) => {
  try {
    const { attractionId } = req.params;
    
    const [rows] = await db.query(
      'SELECT id FROM favorites WHERE user_id = ? AND attraction_id = ?',
      [req.userId, attractionId]
    );
    
    res.json({ success: true, data: { isFavorite: rows.length > 0 } });
  } catch (error) {
    console.error('检查收藏状态错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

module.exports = router;
