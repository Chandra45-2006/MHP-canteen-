import { Router, Response } from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order';
import User from '../models/User';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/auth';
import { sendOrderConfirmationEmail } from '../email';

const router = Router();

function generateOrderId(): string {
  return `MHP-${Math.floor(Math.random() * 90000) + 10000}`;
}

// GET /api/orders — user gets their own; admin gets all
router.get('/', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const query = req.userRole === 'admin' ? {} : { userId: req.userId };
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/all — admin only, all orders with user details
router.get('/all', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'firstName lastName email phone')
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/user/:userId — admin gets full history for a specific user
router.get('/user/:userId', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json({ user, orders });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id
router.get('/:id', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id })
      .populate('userId', 'firstName lastName email phone');
    if (!order) return res.status(404).json({ error: 'Order not found' });
    // User can only see their own order unless admin
    if (req.userRole !== 'admin' && order.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    res.json(order);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/orders — create order (authenticated user)
router.post('/', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { items, paymentMethod, preOrderTime, tableId, tableNumber } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items are required' });
    }

    // Fetch user snapshot
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const subtotal = items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);
    const platformFee = 20;
    const tax = parseFloat((subtotal * 0.05).toFixed(2));
    const total = parseFloat((subtotal + platformFee + tax).toFixed(2));
    const estimatedReadyAt = new Date(Date.now() + 12 * 60 * 1000);

    const order = await Order.create({
      orderId: generateOrderId(),
      userId: req.userId,
      userSnapshot: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
      },
      items: items.map((i: any) => ({
        menuItemId: i.id || i.menuItemId || '',
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image: i.image || '',
        isVeg: i.isVeg,
      })),
      subtotal,
      platformFee,
      tax,
      total,
      paymentMethod: paymentMethod || 'online',
      paymentStatus: 'paid',
      preOrderTime,
      tableId,
      tableNumber,
      status: 'pending',
      estimatedReadyAt,
    });

    // Auto-progress status
    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, { $set: { status: 'confirmed' } });
    }, 5000);
    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, { $set: { status: 'preparing' } });
    }, 20000);

    // Send order confirmation email (non-blocking)
    sendOrderConfirmationEmail({
      to: user.email,
      userName: user.firstName,
      orderId: order.orderId,
      items: order.items.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
      subtotal,
      platformFee,
      tax,
      total,
      paymentMethod: paymentMethod || 'online',
      estimatedReadyAt,
    }).catch(err => console.error('Email send failed:', err.message));

    res.status(201).json({
      id: order.orderId,
      ...order.toObject(),
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/orders/:id/status — admin can update; auto-advance for users
router.put('/:id/status', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending','confirmed','preparing','ready','completed','cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    // Only admin can manually set status (except cancel by user)
    if (req.userRole !== 'admin' && status !== 'cancelled') {
      return res.status(403).json({ error: 'Only admins can update order status' });
    }

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      { $set: { status } },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id/status
router.get('/:id/status', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id }).select('orderId status estimatedReadyAt createdAt');
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({
      id: order.orderId,
      status: order.status,
      estimatedReadyAt: order.estimatedReadyAt,
      createdAt: order.createdAt,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
