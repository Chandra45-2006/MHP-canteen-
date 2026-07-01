import User from './models/User';
import { Table } from './models/Table';

export async function seedAdmin() {
  const existing = await User.findOne({ role: 'admin' });

  if (existing) {
    // Do NOT overwrite existing admin — password stays as set in DB
    console.log('✅ Admin user exists — email: admin@mhpcanteen.com');
    return;
  }

  // Only create if no admin exists at all
  await User.create({
    firstName: 'Admin',
    lastName: 'MHP',
    email: 'admin@mhpcanteen.com',
    phone: '9999999999',
    password: 'Admin@MHP2026',
    role: 'admin',
  });
  console.log('✅ Admin user created — email: admin@mhpcanteen.com | password: Admin@MHP2026');
}

export async function seedTables() {
  const count = await Table.countDocuments();
  if (count > 0) return;

  const tables = [
    { number: 'F01', zone: 'Family Zone', capacity: 4, status: 'available', proximity: '~8 meters' },
    { number: 'F02', zone: 'Family Zone', capacity: 6, status: 'available', proximity: '~10 meters' },
    { number: 'F03', zone: 'Family Zone', capacity: 4, status: 'available', proximity: '~12 meters' },
    { number: 'F04', zone: 'Family Zone', capacity: 2, status: 'available', proximity: '~6 meters' },
    { number: 'F05', zone: 'Family Zone', capacity: 4, status: 'available', proximity: '~8 meters' },
    { number: 'C01', zone: 'Couple Zone', capacity: 4, status: 'available', proximity: '~5 meters' },
    { number: 'C02', zone: 'Couple Zone', capacity: 4, status: 'available', proximity: '~7 meters' },
    { number: 'C03', zone: 'Couple Zone', capacity: 6, status: 'available', proximity: '~9 meters' },
    { number: 'C04', zone: 'Couple Zone', capacity: 2, status: 'available', proximity: '~4 meters' },
    { number: 'W01', zone: 'Window Zone', capacity: 2, status: 'available', proximity: '~10 meters' },
    { number: 'W02', zone: 'Window Zone', capacity: 4, status: 'available', proximity: '~11 meters' },
    { number: 'W03', zone: 'Window Zone', capacity: 2, status: 'available', proximity: '~12 meters' },
    { number: 'W04', zone: 'Window Zone', capacity: 2, status: 'available', proximity: '~12 meters' },
    { number: 'W05', zone: 'Window Zone', capacity: 6, status: 'available', proximity: '~13 meters' },
  ];

  await Table.insertMany(tables);
  console.log('✅ 14 tables seeded');
}
