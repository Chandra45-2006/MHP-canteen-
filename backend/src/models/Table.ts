import mongoose, { Document, Schema } from 'mongoose';

export interface ITable extends Document {
  number: string;
  zone: 'Family Zone' | 'Couple Zone' | 'Window Zone';
  capacity: number;
  status: 'available' | 'occupied' | 'reserved';
  proximity: string;
}

export interface ITableReservation extends Document {
  reservationId: string;
  tableId: mongoose.Types.ObjectId;
  tableNumber: string;
  tableZone: string;
  orderId: string;
  userId: mongoose.Types.ObjectId;
  userSnapshot: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  status: 'pending' | 'confirmed' | 'cancelled';
  reservedAt: Date;
  createdAt: Date;
}

const TableSchema = new Schema<ITable>({
  number:    { type: String, required: true, unique: true },
  zone:      { type: String, enum: ['Family Zone','Couple Zone','Window Zone'], required: true },
  capacity:  { type: Number, required: true },
  status:    { type: String, enum: ['available','occupied','reserved'], default: 'available' },
  proximity: { type: String },
}, { timestamps: true });

const TableReservationSchema = new Schema<ITableReservation>({
  reservationId: { type: String, required: true, unique: true },
  tableId:       { type: Schema.Types.ObjectId, ref: 'Table', required: true },
  tableNumber:   { type: String, required: true },
  tableZone:     { type: String },
  orderId:       { type: String, required: true },
  userId:        { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userSnapshot: {
    firstName: String,
    lastName:  String,
    email:     String,
    phone:     String,
  },
  status:     { type: String, enum: ['pending','confirmed','cancelled'], default: 'confirmed' },
  reservedAt: { type: Date, default: Date.now },
}, { timestamps: true });

TableReservationSchema.index({ userId: 1, createdAt: -1 });
TableReservationSchema.index({ tableId: 1, status: 1 });

export const Table = mongoose.model<ITable>('Table', TableSchema);
export const TableReservation = mongoose.model<ITableReservation>('TableReservation', TableReservationSchema);
