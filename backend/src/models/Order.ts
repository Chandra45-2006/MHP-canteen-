import mongoose, { Document, Schema } from 'mongoose';

export interface IOrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isVeg: boolean;
}

export interface IOrder extends Document {
  orderId: string;
  userId: mongoose.Types.ObjectId;
  userSnapshot: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  items: IOrderItem[];
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
  paymentMethod: 'upi' | 'counter' | 'card' | 'online';
  paymentStatus: 'pending' | 'paid' | 'failed';
  preOrderTime?: string;
  tableId?: string;
  tableNumber?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  estimatedReadyAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  menuItemId: { type: String, required: true },
  name:       { type: String, required: true },
  price:      { type: Number, required: true },
  quantity:   { type: Number, required: true, min: 1 },
  image:      { type: String },
  isVeg:      { type: Boolean },
}, { _id: false });

const OrderSchema = new Schema<IOrder>({
  orderId:    { type: String, required: true, unique: true },
  userId:     { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userSnapshot: {
    firstName: String,
    lastName:  String,
    email:     String,
    phone:     String,
  },
  items:          { type: [OrderItemSchema], required: true },
  subtotal:       { type: Number, required: true },
  platformFee:    { type: Number, required: true, default: 20 },
  tax:            { type: Number, required: true },
  total:          { type: Number, required: true },
  paymentMethod:  { type: String, enum: ['upi','counter','card','online'], default: 'online' },
  paymentStatus:  { type: String, enum: ['pending','paid','failed'], default: 'paid' },
  preOrderTime:   { type: String },
  tableId:        { type: String },
  tableNumber:    { type: String },
  status: {
    type: String,
    enum: ['pending','confirmed','preparing','ready','completed','cancelled'],
    default: 'pending',
  },
  estimatedReadyAt: { type: Date, required: true },
}, { timestamps: true });

// Index for fast user-based queries
OrderSchema.index({ userId: 1, createdAt: -1 });
OrderSchema.index({ status: 1 });

export default mongoose.model<IOrder>('Order', OrderSchema);
