import { Router, Response } from 'express';
import { Table, TableReservation } from '../models/Table';
import User from '../models/User';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

function generateReservationId(): string {
  return `RES-${Math.floor(Math.random() * 90000) + 10000}`;
}

// GET /api/tables
router.get('/', async (req, res) => {
  try {
    const { zone, status } = req.query;
    const query: any = {};
    if (zone && zone !== 'All') query.zone = zone;
    if (status) query.status = status;

    const tables = await Table.find(query);
    const mapped = tables.map((t, i) => ({
      id: t._id.toString(),
      number: t.number,
      zone: t.zone,
      capacity: t.capacity,
      isAvailable: t.status === 'available',
      status: t.status,
      proximity: t.proximity,
      position: { row: Math.floor(i / 5) + 1, col: (i % 5) + 1 },
    }));
    res.json({ success: true, data: { tables: mapped, total: mapped.length } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/tables/zones
router.get('/zones', (_req, res) => {
  res.json({ zones: ['All', 'Family Zone', 'Couple Zone', 'Window Zone'] });
});

// GET /api/tables/reservations — user or admin
router.get('/reservations', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const query = req.userRole === 'admin' ? {} : { userId: req.userId };
    const reservations = await TableReservation.find(query)
      .populate('tableId', 'number zone capacity')
      .populate('userId', 'firstName lastName email phone')
      .sort({ createdAt: -1 });
    res.json({ reservations });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/tables/:id
router.get('/:id', async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) return res.status(404).json({ error: 'Table not found' });
    res.json(table);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tables/reserve — after payment
router.post('/reserve', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { orderId, tableId, userId } = req.body;
    if (!orderId || !tableId) {
      return res.status(400).json({ error: 'orderId and tableId are required' });
    }

    const table = await Table.findById(tableId);
    if (!table) return res.status(404).json({ error: 'Table not found' });
    if (table.status !== 'available') {
      return res.status(400).json({ error: 'Table is not available' });
    }

    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Mark table reserved
    table.status = 'reserved';
    await table.save();

    const reservation = await TableReservation.create({
      reservationId: generateReservationId(),
      tableId: table._id,
      tableNumber: table.number,
      tableZone: table.zone,
      orderId,
      userId: req.userId,
      userSnapshot: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
      },
      status: 'confirmed',
      reservedAt: new Date(),
    });

    res.status(201).json(reservation);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/tables/reservations/:id/cancel
router.put('/reservations/:id/cancel', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const reservation = await TableReservation.findById(req.params.id);
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' });

    reservation.status = 'cancelled';
    await reservation.save();

    // Free the table
    await Table.findByIdAndUpdate(reservation.tableId, { status: 'available' });
    res.json(reservation);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/tables/admin/all — admin sees all reservations with user info
router.get('/admin/all', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const reservations = await TableReservation.find({})
      .populate('userId', 'firstName lastName email phone')
      .populate('tableId', 'number zone capacity status')
      .sort({ createdAt: -1 });
    res.json({ reservations });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
