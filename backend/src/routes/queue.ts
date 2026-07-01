import { Router } from 'express';
import Order from '../models/Order';
import { QueueSlot } from '../types';

const router = Router();

function levelFromCount(count: number): { level: 'low' | 'medium' | 'high'; wait: number } {
  if (count < 5) return { level: 'low', wait: 5 };
  if (count < 12) return { level: 'medium', wait: 12 };
  return { level: 'high', wait: 20 };
}

// Generate queue slots for the day (static time buckets, not random)
function generateQueueSlots(): QueueSlot[] {
  const slots: QueueSlot[] = [];
  const times = ['11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '5:00 PM', '5:30 PM', '6:00 PM'];

  times.forEach(time => {
    // Fixed reasonable estimates per slot (not random)
    const queue = 0;
    slots.push({ time, queue, wait: 5, level: 'low' });
  });

  return slots;
}

// GET /api/queue - Get current queue status based on active DB orders
router.get('/', async (req, res) => {
  try {
    // Count orders that are currently active (pending, confirmed, or preparing)
    const activeCount = await Order.countDocuments({
      status: { $in: ['pending', 'confirmed', 'preparing'] },
    });

    const { level, wait } = levelFromCount(activeCount);

    // Build time slots — seed each slot with proportional share of active orders
    const times = ['11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '5:00 PM', '5:30 PM', '6:00 PM'];
    const slots: QueueSlot[] = times.map(time => {
      const slotCount = 0; // will be 0 when no preorders; future: group by preOrderTime
      const s = levelFromCount(slotCount);
      return { time, queue: slotCount, wait: s.wait, level: s.level };
    });

    res.json({
      current: {
        queue: activeCount,
        wait,
        level,
      },
      slots,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/queue/slots - Get available time slots
router.get('/slots', async (req, res) => {
  try {
    const slots = generateQueueSlots();
    res.json({ slots });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
