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

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const { lang = 'zh' } = req.query;
    
    const [rows] = await db.query(`
      SELECT a.id, a.name_zh, a.name_en, a.description_zh, a.description_en, a.image_url, h.created_at
      FROM browse_history h
      JOIN attractions a ON h.attraction_id = a.id
      WHERE h.user_id = ?
      ORDER BY h.created_at DESC
      LIMIT 50
    `, [req.userId]);
    
    const history = rows.map(item => ({
      id: item.id,
      name: lang === 'en' ? item.name_en : item.name_zh,
      description: lang === 'en' ? item.description_en : item.description_zh,
      image_url: item.image_url,
      created_at: item.created_at
    }));
    
    res.json({ success: true, data: history });
  } catch (error) {
    console.error('获取浏览历史错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

router.delete('/clear', authMiddleware, async (req, res) => {
  try {
    await db.query('DELETE FROM browse_history WHERE user_id = ?', [req.userId]);
    res.json({ success: true, message: '历史记录已清空' });
  } catch (error) {
    console.error('清空历史错误:', error);
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

module.exports = router;
