import jsPDF from 'jspdf';
import { CartItem } from '../types';
import { authStore } from '../api/client';

export interface InvoiceData {
  orderId: string;
  items: CartItem[];
  paymentMethod?: string;
  tableNumber?: string;
  createdAt?: string;
}

function numberToWords(num: number): string {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  if (num === 0) return 'zero';
  let result = '';
  if (num >= 1000) { result += ones[Math.floor(num / 1000)] + ' thousand '; num %= 1000; }
  if (num >= 100)  { result += ones[Math.floor(num / 100)] + ' hundred '; num %= 100; }
  if (num >= 20)   { result += tens[Math.floor(num / 10)] + ' '; num %= 10; }
  else if (num >= 10) { result += teens[num - 10] + ' '; num = 0; }
  if (num > 0)     { result += ones[num] + ' '; }
  return result.trim();
}

export function generateInvoicePDF(data: InvoiceData): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const user = authStore.getUser();
  const pageW = 210;

  const subtotal = data.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const platformFee = 20;
  const tax = parseFloat((subtotal * 0.05).toFixed(2));
  const total = parseFloat((subtotal + platformFee + tax).toFixed(2));
  const orderDate = data.createdAt ? new Date(data.createdAt) : new Date();

  // ── Header background
  doc.setFillColor(194, 65, 12); // primary orange
  doc.rect(0, 0, pageW, 42, 'F');

  // Logo text
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('MHP Smart Canteen', pageW / 2, 16, { align: 'center' });

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Vignan University, Guntur, Andhra Pradesh', pageW / 2, 23, { align: 'center' });
  doc.text('support@mhpcanteen.ac.in  |  +91 99999 88888', pageW / 2, 29, { align: 'center' });

  // Invoice label
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('TAX INVOICE', pageW / 2, 38, { align: 'center' });

  // ── Invoice meta box
  doc.setTextColor(30, 30, 30);
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(14, 48, pageW - 28, 30, 2, 2, 'F');

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Invoice Details', 19, 56);
  doc.setFont('helvetica', 'normal');
  doc.text(`Order ID   :  ${data.orderId}`, 19, 63);
  doc.text(`Date         :  ${orderDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}  ${orderDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`, 19, 70);
  doc.text(`Payment    :  ${(data.paymentMethod || 'online').toUpperCase()}`, 19, 77);

  // Customer info (right side)
  doc.setFont('helvetica', 'bold');
  doc.text('Billed To', 120, 56);
  doc.setFont('helvetica', 'normal');
  doc.text(user ? `${user.firstName} ${user.lastName}` : 'Guest Customer', 120, 63);
  if (user?.email) doc.text(user.email, 120, 70);
  if (user?.phone) doc.text(`+91 ${user.phone}`, 120, 77);

  // ── Table reservation
  let y = 85;
  if (data.tableNumber) {
    doc.setFillColor(239, 246, 255);
    doc.roundedRect(14, y, pageW - 28, 10, 2, 2, 'F');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(37, 99, 235);
    doc.text(`Table Reserved:  ${data.tableNumber}`, 19, y + 7);
    doc.setTextColor(30, 30, 30);
    y += 15;
  }

  // ── Items table header
  doc.setFillColor(194, 65, 12);
  doc.rect(14, y, pageW - 28, 9, 'F');
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('#',  19,  y + 6);
  doc.text('Item Name', 28, y + 6);
  doc.text('Type',     120, y + 6);
  doc.text('Qty',      140, y + 6);
  doc.text('Rate',     155, y + 6);
  doc.text('Amount',   175, y + 6);
  y += 9;

  // ── Items rows
  doc.setTextColor(30, 30, 30);
  data.items.forEach((item, idx) => {
    const rowBg = idx % 2 === 0 ? [255, 255, 255] : [249, 250, 251];
    doc.setFillColor(rowBg[0], rowBg[1], rowBg[2]);
    doc.rect(14, y, pageW - 28, 9, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`${idx + 1}`, 19, y + 6);
    // Truncate long names
    const name = item.name.length > 35 ? item.name.slice(0, 32) + '...' : item.name;
    doc.text(name, 28, y + 6);
    doc.setTextColor(item.isVeg ? 34 : 185, item.isVeg ? 197 : 28, item.isVeg ? 94 : 28);
    doc.text(item.isVeg ? 'VEG' : 'NON-VEG', 120, y + 6);
    doc.setTextColor(30, 30, 30);
    doc.text(`${item.quantity}`, 142, y + 6);
    doc.text(`Rs.${item.price.toFixed(2)}`, 153, y + 6);
    doc.setFont('helvetica', 'bold');
    doc.text(`Rs.${(item.price * item.quantity).toFixed(2)}`, 173, y + 6);
    doc.setFont('helvetica', 'normal');
    y += 9;
  });

  // ── Totals section
  y += 4;
  doc.setDrawColor(220, 220, 220);
  doc.line(14, y, pageW - 14, y);
  y += 6;

  const addRow = (label: string, value: string, bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(bold ? 11 : 9);
    doc.text(label, 140, y);
    doc.text(value, 196, y, { align: 'right' });
    y += 7;
  };

  addRow('Subtotal',     `Rs.${subtotal.toFixed(2)}`);
  addRow('Platform Fee', `Rs.${platformFee.toFixed(2)}`);
  addRow('GST (5%)',     `Rs.${tax.toFixed(2)}`);
  doc.line(140, y - 2, 196, y - 2);
  y += 1;
  addRow('TOTAL PAID',  `Rs.${total.toFixed(2)}`, true);

  // Amount in words
  y += 2;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(100, 100, 100);
  doc.text(`Amount in words: ${numberToWords(Math.round(total))} rupees only`, 14, y);

  // ── Footer
  const pageH = 297;
  doc.setFillColor(249, 250, 251);
  doc.rect(0, pageH - 22, pageW, 22, 'F');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text('Thank you for dining at MHP Smart Canteen!', pageW / 2, pageH - 14, { align: 'center' });
  doc.text('This is a computer-generated invoice — no signature required.', pageW / 2, pageH - 9, { align: 'center' });

  // Save
  const filename = `MHP_Invoice_${data.orderId}_${Date.now()}.pdf`;
  doc.save(filename);
}

// Legacy class export for backward compat
export class InvoiceGenerator {
  static generateInvoice(data: InvoiceData) { generateInvoicePDF(data); }
}
