const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// 获取所有订单
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'username avatar')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// 获取用户的订单
router.get('/myorders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// 创建新订单
router.post('/', auth, async (req, res) => {
  try {
    const {
      type,
      server,
      startRank,
      targetRank,
      hero,
      currentPower,
      targetPower,
      winRate,
      days,
      description,
      price
    } = req.body;
    
    const order = new Order({
      userId: req.user._id,
      type,
      server,
      startRank,
      targetRank,
      hero,
      currentPower,
      targetPower,
      winRate,
      days,
      description,
      price
    });
    
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(400).json({ message: '创建订单失败', error: error.message });
  }
});

// 接取订单
router.put('/:id/accept', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (order) {
      if (order.status !== 'pending') {
        return res.status(400).json({ message: '此订单已被接取' });
      }
      
      order.status = 'accepted';
      order.playerId = req.user._id;
      
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: '订单未找到' });
    }
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

module.exports = router;