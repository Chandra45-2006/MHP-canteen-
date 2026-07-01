import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';

// Ensure env is loaded regardless of working directory
dotenv.config({ path: path.join(process.cwd(), '.env') });
dotenv.config({ path: path.join(process.cwd(), 'backend', '.env') });
dotenv.config();

// Create transporter — uses Gmail App Password from .env
console.log(`📧 Email config: USER=${process.env.EMAIL_USER || 'NOT SET'}, PASS=${process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length + ' chars' : 'NOT SET'}`);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password (not your Gmail password)
  },
});

export interface OrderEmailData {
  to: string;
  userName: string;
  orderId: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
  paymentMethod: string;
  estimatedReadyAt: Date;
}

export async function sendOrderConfirmationEmail(data: OrderEmailData): Promise<void> {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('📧 Email not configured — skipping confirmation email');
    return;
  }

  const itemsHtml = data.items.map(item => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #f3f4f6;">${item.name}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #f3f4f6;text-align:center;">${item.quantity}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #f3f4f6;text-align:right;">₹${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  const readyTime = new Date(data.estimatedReadyAt).toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit',
  });

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;margin:0;padding:0;">
  <div style="max-width:520px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.07);">
    
    <!-- Header -->
    <div style="background:#c2410c;padding:28px 32px;text-align:center;">
      <h1 style="color:#fff;margin:0;font-size:22px;font-weight:900;letter-spacing:-0.5px;">🍽️ MHP Smart Canteen</h1>
      <p style="color:#fde8dc;margin:6px 0 0;font-size:13px;">Order Confirmation</p>
    </div>

    <!-- Body -->
    <div style="padding:28px 32px;">
      <p style="font-size:16px;font-weight:700;color:#1f2937;margin:0 0 4px;">Hi ${data.userName}! 👋</p>
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px;">Your order has been placed successfully and is being prepared.</p>

      <!-- Order ID -->
      <div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:14px 18px;margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:12px;color:#92400e;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;">Order ID</span>
        <span style="font-size:16px;font-weight:900;color:#c2410c;">${data.orderId}</span>
      </div>

      <!-- Items table -->
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <thead>
          <tr style="background:#f9fafb;">
            <th style="padding:8px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:#9ca3af;font-weight:700;">Item</th>
            <th style="padding:8px 12px;text-align:center;font-size:11px;text-transform:uppercase;color:#9ca3af;font-weight:700;">Qty</th>
            <th style="padding:8px 12px;text-align:right;font-size:11px;text-transform:uppercase;color:#9ca3af;font-weight:700;">Price</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <!-- Totals -->
      <div style="background:#f9fafb;border-radius:10px;padding:14px 18px;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7280;margin-bottom:6px;">
          <span>Subtotal</span><span>₹${data.subtotal.toFixed(2)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7280;margin-bottom:6px;">
          <span>Platform Fee</span><span>₹${data.platformFee.toFixed(2)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7280;margin-bottom:10px;">
          <span>GST (5%)</span><span>₹${data.tax.toFixed(2)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:900;color:#c2410c;border-top:1px solid #e5e7eb;padding-top:10px;">
          <span>Total Paid</span><span>₹${data.total.toFixed(2)}</span>
        </div>
      </div>

      <!-- Ready time -->
      <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:14px 18px;margin-bottom:20px;text-align:center;">
        <p style="margin:0;font-size:13px;color:#166534;font-weight:700;">⏱️ Estimated Ready Time: <strong>${readyTime}</strong></p>
        <p style="margin:6px 0 0;font-size:12px;color:#4ade80;">Collect at Counter 2</p>
      </div>

      <!-- Payment method -->
      <p style="font-size:13px;color:#6b7280;text-align:center;margin:0;">
        Payment: <strong style="color:#1f2937;">${data.paymentMethod === 'counter' ? 'Cash at Counter' : 'Online (UPI)'}</strong>
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;padding:16px 32px;text-align:center;border-top:1px solid #f3f4f6;">
      <p style="margin:0;font-size:11px;color:#9ca3af;">© 2026 MHP Smart Canteen · Vignan University</p>
      <p style="margin:4px 0 0;font-size:11px;color:#9ca3af;">Questions? Contact us at support@mhpcanteen.com</p>
    </div>
  </div>
</body>
</html>`;

  await transporter.sendMail({
    from: `"MHP Smart Canteen" <${process.env.EMAIL_USER}>`,
    to: data.to,
    subject: `✅ Order Confirmed — ${data.orderId} | MHP Smart Canteen`,
    html,
  });

  console.log(`📧 Order confirmation email sent to ${data.to}`);
}
