import mongoose, { Document, Schema } from 'mongoose';

export interface IMenuItem extends Document {
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  isVeg: boolean;
  isAvailable: boolean;
}

const MenuItemSchema = new Schema<IMenuItem>({
  name:        { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true, min: 0 },
  image:       { type: String, required: true },
  category:    { type: String, required: true },
  rating:      { type: Number, default: 4.0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0, min: 0 },
  isVeg:       { type: Boolean, required: true },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<IMenuItem>('MenuItem', MenuItemSchema);
