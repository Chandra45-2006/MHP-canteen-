import { Router } from 'express';
import { FoodItem } from '../types';

const router = Router();

// Menu data
const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Beverages', 'Desserts', 'Curries', 'Breads'];

const FOOD_ITEMS: FoodItem[] = [
  // Breakfast Items
  {
    id: '1',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato masala, served with sambar and coconut chutney',
    price: 60,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400',
    category: 'Breakfast',
    rating: 4.5,
    reviewCount: 120,
    isVeg: true
  },
  {
    id: '2',
    name: 'Plain Dosa',
    description: 'Crispy plain rice crepe served with sambar and coconut chutney',
    price: 45,
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
    category: 'Breakfast',
    rating: 4.3,
    reviewCount: 95,
    isVeg: true
  },
  {
    id: '3',
    name: 'Idli',
    description: 'Steamed rice cakes served with lentil soup and coconut chutney',
    price: 40,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    category: 'Breakfast',
    rating: 4.4,
    reviewCount: 85,
    isVeg: true
  },
  {
    id: '4',
    name: 'Sambar Idli',
    description: 'Steamed rice cakes soaked in lentil soup, served with coconut chutney',
    price: 50,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    category: 'Breakfast',
    rating: 4.6,
    reviewCount: 110,
    isVeg: true
  },
  {
    id: '5',
    name: 'Upma',
    description: 'Creamy semolina porridge with onions, vegetables, and spices',
    price: 35,
    image: 'https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?w=400',
    category: 'Breakfast',
    rating: 4.2,
    reviewCount: 70,
    isVeg: true
  },
  {
    id: '6',
    name: 'Chicken Dosa',
    description: 'Crispy rice crepe filled with spiced chicken masala, served with sambar and chutney',
    price: 80,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
    category: 'Breakfast',
    rating: 4.7,
    reviewCount: 95,
    isVeg: false
  },
  {
    id: '7',
    name: 'Egg Dosa',
    description: 'Crispy rice crepe with egg topping, served with sambar and chutney',
    price: 70,
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400',
    category: 'Breakfast',
    rating: 4.5,
    reviewCount: 88,
    isVeg: false
  },
  {
    id: '8',
    name: 'Parota',
    description: 'Flaky layered flatbread served with salan and chutney',
    price: 55,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
    category: 'Breakfast',
    rating: 4.4,
    reviewCount: 102,
    isVeg: true
  },
  {
    id: '9',
    name: 'Puri',
    description: 'Deep-fried bread served with potato curry and chutney',
    price: 45,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Breakfast',
    rating: 4.3,
    reviewCount: 90,
    isVeg: true
  },
  {
    id: '10',
    name: 'Bonda',
    description: 'Deep-fried lentil fritters served with sambar and chutney',
    price: 30,
    image: 'https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400',
    category: 'Breakfast',
    rating: 4.2,
    reviewCount: 75,
    isVeg: true
  },
  {
    id: '11',
    name: 'Pongal',
    description: 'Rice and lentil porridge tempered with ghee, cashews, and pepper',
    price: 50,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    category: 'Breakfast',
    rating: 4.4,
    reviewCount: 85,
    isVeg: true
  },
  {
    id: '12',
    name: 'Poha',
    description: 'Flattened rice cooked with onions, peanuts, and spices',
    price: 35,
    image: 'https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?w=400',
    category: 'Breakfast',
    rating: 4.2,
    reviewCount: 70,
    isVeg: true
  },
  {
    id: '13',
    name: 'Set Dosa',
    description: 'Three crispy dosas served with sambar and coconut chutney',
    price: 55,
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
    category: 'Breakfast',
    rating: 4.4,
    reviewCount: 90,
    isVeg: true
  },
  {
    id: '14',
    name: 'Ghee Roast',
    description: 'Crispy dosa roasted with ghee, served with sambar and chutney',
    price: 70,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400',
    category: 'Breakfast',
    rating: 4.6,
    reviewCount: 110,
    isVeg: true
  },
  {
    id: '15',
    name: 'Rava Dosa',
    description: 'Crispy semolina crepe with onions, served with sambar and chutney',
    price: 55,
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
    category: 'Breakfast',
    rating: 4.3,
    reviewCount: 85,
    isVeg: true
  },
  {
    id: '16',
    name: 'Onion Dosa',
    description: 'Crispy dosa topped with fried onions, served with sambar and chutney',
    price: 60,
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
    category: 'Breakfast',
    rating: 4.4,
    reviewCount: 95,
    isVeg: true
  },
  {
    id: '17',
    name: 'Poori Masala',
    description: 'Deep-fried bread served with spiced potato curry',
    price: 50,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Breakfast',
    rating: 4.5,
    reviewCount: 105,
    isVeg: true
  },

  // Curries
  {
    id: '18',
    name: 'Paneer Butter Masala',
    description: 'Cottage cheese cubes in rich tomato and cream gravy',
    price: 100,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400',
    category: 'Curries',
    rating: 4.6,
    reviewCount: 180,
    isVeg: true
  },
  {
    id: '19',
    name: 'Palak Paneer',
    description: 'Cottage cheese cubes in creamy spinach gravy',
    price: 95,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Curries',
    rating: 4.5,
    reviewCount: 150,
    isVeg: true
  },
  {
    id: '20',
    name: 'Chicken Tikka Masala',
    description: 'Tender chicken pieces in creamy tomato and yogurt gravy',
    price: 140,
    image: 'https://images.unsplash.com/photo-1598023696406-9f3e3b1d1f3e?w=400',
    category: 'Curries',
    rating: 4.7,
    reviewCount: 220,
    isVeg: false
  },
  {
    id: '21',
    name: 'Dal Makhani',
    description: 'Creamy black lentils cooked with butter and cream',
    price: 85,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Curries',
    rating: 4.4,
    reviewCount: 160,
    isVeg: true
  },
  {
    id: '22',
    name: 'Rajma Masala',
    description: 'Red kidney beans in spicy tomato gravy',
    price: 75,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Curries',
    rating: 4.3,
    reviewCount: 140,
    isVeg: true
  },
  {
    id: '23',
    name: 'Kadhai Chicken',
    description: 'Spicy chicken curry with bell peppers in a kadhai',
    price: 130,
    image: 'https://images.unsplash.com/photo-1598023696406-9f3e3b1d1f3e?w=400',
    category: 'Curries',
    rating: 4.6,
    reviewCount: 180,
    isVeg: false
  },
  {
    id: '24',
    name: 'Mixed Veg Curry',
    description: 'Assorted vegetables in spiced gravy',
    price: 70,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Curries',
    rating: 4.2,
    reviewCount: 120,
    isVeg: true
  },
  {
    id: '25',
    name: 'Egg Curry',
    description: 'Hard-boiled eggs in spicy onion-tomato gravy',
    price: 80,
    image: 'https://images.unsplash.com/photo-1598023696406-9f3e3b1d1f3e?w=400',
    category: 'Curries',
    rating: 4.4,
    reviewCount: 95,
    isVeg: false
  },
  {
    id: '26',
    name: 'Chana Masala',
    description: 'Spiced chickpea curry with onions and tomatoes',
    price: 65,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Curries',
    rating: 4.3,
    reviewCount: 110,
    isVeg: true
  },
  {
    id: '27',
    name: 'Fish Curry',
    description: 'Fresh fish pieces in tangy coconut-based curry',
    price: 150,
    image: 'https://images.unsplash.com/photo-1598023696406-9f3e3b1d1f3e?w=400',
    category: 'Curries',
    rating: 4.6,
    reviewCount: 140,
    isVeg: false
  },

  // Lunch Items - Biryani & Rice Bowls
  {
    id: '28',
    name: 'Hyderabadi Chicken Biryani',
    description: 'Authentic Hyderabadi style fragrant basmati rice cooked with tender chicken and aromatic spices',
    price: 140,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    category: 'Lunch',
    rating: 4.8,
    reviewCount: 250,
    isVeg: false
  },
  {
    id: '29',
    name: 'Veg Dum Biryani',
    description: 'Layered biryani with mixed vegetables, herbs and aromatic spices cooked in dum style',
    price: 110,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    category: 'Lunch',
    rating: 4.5,
    reviewCount: 180,
    isVeg: true
  },
  {
    id: '30',
    name: 'Mutton Biryani',
    description: 'Rich and flavorful basmati rice cooked with tender mutton pieces and special spices',
    price: 160,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    category: 'Lunch',
    rating: 4.7,
    reviewCount: 200,
    isVeg: false
  },
  {
    id: '31',
    name: 'Egg Biryani',
    description: 'Aromatic basmati rice cooked with boiled eggs and special biryani masala',
    price: 90,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.4,
    reviewCount: 150,
    isVeg: false
  },
  {
    id: '32',
    name: 'Paneer Biryani',
    description: 'Fragrant rice with cottage cheese cubes, vegetables and aromatic spices',
    price: 100,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    category: 'Lunch',
    rating: 4.3,
    reviewCount: 120,
    isVeg: true
  },
  {
    id: '33',
    name: 'Chicken Rice Bowl',
    description: 'Grilled chicken pieces with seasoned rice, vegetables and special sauce',
    price: 85,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.5,
    reviewCount: 140,
    isVeg: false
  },
  {
    id: '34',
    name: 'Veg Rice Bowl',
    description: 'Mixed vegetables with seasoned rice, herbs and tangy sauce',
    price: 70,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.2,
    reviewCount: 100,
    isVeg: true
  },
  {
    id: '35',
    name: 'Schezwan Rice Bowl',
    description: 'Spicy Indo-Chinese style rice with vegetables and Schezwan sauce',
    price: 75,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.4,
    reviewCount: 130,
    isVeg: true
  },
  {
    id: '36',
    name: 'Mango Rice Bowl',
    description: 'Seasonal special with raw mango, rice and spices - perfect for summer',
    price: 65,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.3,
    reviewCount: 90,
    isVeg: true
  },
  {
    id: '37',
    name: 'Lemon Rice Bowl',
    description: 'Tangy lemon flavored rice with peanuts and curry leaves',
    price: 60,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.1,
    reviewCount: 85,
    isVeg: true
  },
  {
    id: '38',
    name: 'Coconut Rice Bowl',
    description: 'Aromatic rice cooked with coconut, cashews and mild spices',
    price: 65,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.2,
    reviewCount: 95,
    isVeg: true
  },
  {
    id: '39',
    name: 'Tomato Rice Bowl',
    description: 'Spicy and tangy tomato rice with herbs and spices',
    price: 55,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.0,
    reviewCount: 80,
    isVeg: true
  },
  {
    id: '40',
    name: 'Curd Rice',
    description: 'Seasoned yogurt rice with tempered spices and herbs',
    price: 45,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.3,
    reviewCount: 110,
    isVeg: true
  },
  {
    id: '41',
    name: 'Tamarind Rice',
    description: 'Tangy tamarind flavored rice with peanuts and sesame seeds',
    price: 50,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    category: 'Lunch',
    rating: 4.4,
    reviewCount: 95,
    isVeg: true
  },

  // Breads
  {
    id: '42',
    name: 'Butter Naan',
    description: 'Soft leavened bread cooked in tandoor with butter',
    price: 25,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.5,
    reviewCount: 200,
    isVeg: true
  },
  {
    id: '43',
    name: 'Garlic Naan',
    description: 'Soft naan bread topped with garlic and coriander',
    price: 30,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.6,
    reviewCount: 180,
    isVeg: true
  },
  {
    id: '44',
    name: 'Roti',
    description: 'Whole wheat flatbread cooked on tawa',
    price: 15,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.2,
    reviewCount: 120,
    isVeg: true
  },
  {
    id: '45',
    name: 'Lachha Paratha',
    description: 'Layered flaky paratha with ghee',
    price: 35,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.4,
    reviewCount: 140,
    isVeg: true
  },
  {
    id: '46',
    name: 'Tandoori Roti',
    description: 'Whole wheat roti cooked in tandoor',
    price: 20,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.3,
    reviewCount: 100,
    isVeg: true
  },
  {
    id: '47',
    name: 'Missi Roti',
    description: 'Spiced gram flour flatbread with herbs',
    price: 25,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.4,
    reviewCount: 85,
    isVeg: true
  },
  {
    id: '48',
    name: 'Stuffed Paratha',
    description: 'Flaky paratha stuffed with spiced potatoes',
    price: 40,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Breads',
    rating: 4.5,
    reviewCount: 110,
    isVeg: true
  },

  // Snacks
  {
    id: '49',
    name: 'Samosa',
    description: 'Crispy pastry filled with spiced potatoes and peas',
    price: 25,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Snacks',
    rating: 4.4,
    reviewCount: 200,
    isVeg: true
  },
  {
    id: '50',
    name: 'Pav Bhaji',
    description: 'Spiced vegetable mash served with buttered bread rolls',
    price: 65,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
    category: 'Snacks',
    rating: 4.4,
    reviewCount: 130,
    isVeg: true
  },
  {
    id: '51',
    name: 'Chole Bhature',
    description: 'Spiced chickpea curry with fluffy fried bread',
    price: 70,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
    category: 'Snacks',
    rating: 4.5,
    reviewCount: 160,
    isVeg: true
  },
  {
    id: '52',
    name: 'Aloo Tikki',
    description: 'Spiced potato patties served with chutney',
    price: 40,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Snacks',
    rating: 4.3,
    reviewCount: 110,
    isVeg: true
  },
  {
    id: '53',
    name: 'Paneer Pakora',
    description: 'Cottage cheese fritters with gram flour batter',
    price: 55,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    category: 'Snacks',
    rating: 4.4,
    reviewCount: 90,
    isVeg: true
  },
  {
    id: '54',
    name: 'Chilli Chicken',
    description: 'Crispy chicken tossed in spicy Indo-Chinese sauce',
    price: 130,
    image: 'https://images.unsplash.com/photo-1625938145744-e38051539994?w=400',
    category: 'Snacks',
    rating: 4.5,
    reviewCount: 140,
    isVeg: false
  },
  {
    id: '55',
    name: 'Vada Pav',
    description: 'Spiced potato fritter in a bun with chutneys',
    price: 35,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
    category: 'Snacks',
    rating: 4.4,
    reviewCount: 150,
    isVeg: true
  },
  {
    id: '56',
    name: 'Kachori',
    description: 'Crispy fried pastry filled with spiced lentils',
    price: 30,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Snacks',
    rating: 4.3,
    reviewCount: 85,
    isVeg: true
  },
  {
    id: '57',
    name: 'Dahi Vada',
    description: 'Fried lentil dumplings soaked in yogurt with spices',
    price: 45,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Snacks',
    rating: 4.5,
    reviewCount: 120,
    isVeg: true
  },

  // Beverages
  {
    id: '58',
    name: 'Mango Lassi',
    description: 'Sweet yogurt drink with mango pulp and cardamom',
    price: 45,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400',
    category: 'Beverages',
    rating: 4.7,
    reviewCount: 180,
    isVeg: true
  },
  {
    id: '59',
    name: 'Masala Chai',
    description: 'Spiced Indian tea with milk and ginger',
    price: 25,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    category: 'Beverages',
    rating: 4.5,
    reviewCount: 150,
    isVeg: true
  },
  {
    id: '60',
    name: 'Fresh Lime Soda',
    description: 'Refreshing lime drink with soda and mint',
    price: 30,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400',
    category: 'Beverages',
    rating: 4.3,
    reviewCount: 75,
    isVeg: true
  },
  {
    id: '61',
    name: 'Cold Coffee',
    description: 'Chilled coffee with ice cream and whipped cream',
    price: 50,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
    category: 'Beverages',
    rating: 4.6,
    reviewCount: 90,
    isVeg: true
  },
  {
    id: '62',
    name: 'Sweet Lassi',
    description: 'Traditional sweet yogurt drink with rose water',
    price: 35,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400',
    category: 'Beverages',
    rating: 4.4,
    reviewCount: 120,
    isVeg: true
  },
  {
    id: '63',
    name: 'Orange Juice',
    description: 'Fresh squeezed orange juice',
    price: 40,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400',
    category: 'Beverages',
    rating: 4.5,
    reviewCount: 95,
    isVeg: true
  },
  {
    id: '64',
    name: 'Badam Milk',
    description: 'Almond flavored milk with nuts and saffron',
    price: 35,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400',
    category: 'Beverages',
    rating: 4.3,
    reviewCount: 85,
    isVeg: true
  },

  // Desserts - Ice Creams & Indian Sweets
  {
    id: '65',
    name: 'Vanilla Ice Cream',
    description: 'Classic creamy vanilla ice cream with real vanilla beans',
    price: 45,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.5,
    reviewCount: 120,
    isVeg: true
  },
  {
    id: '66',
    name: 'Chocolate Ice Cream',
    description: 'Rich and creamy chocolate ice cream with dark chocolate chunks',
    price: 50,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.7,
    reviewCount: 150,
    isVeg: true
  },
  {
    id: '67',
    name: 'Strawberry Ice Cream',
    description: 'Fresh strawberry ice cream with real fruit pieces',
    price: 50,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.6,
    reviewCount: 140,
    isVeg: true
  },
  {
    id: '68',
    name: 'Butterscotch Ice Cream',
    description: 'Caramelized butterscotch ice cream with praline bits',
    price: 55,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.8,
    reviewCount: 160,
    isVeg: true
  },
  {
    id: '69',
    name: 'Mango Ice Cream',
    description: 'Tropical mango ice cream with real mango pulp',
    price: 55,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.7,
    reviewCount: 180,
    isVeg: true
  },
  {
    id: '70',
    name: 'Pista Ice Cream',
    description: 'Pistachio ice cream with real pistachio nuts',
    price: 60,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.6,
    reviewCount: 130,
    isVeg: true
  },
  {
    id: '71',
    name: 'Black Current Ice Cream',
    description: 'Tangy black current ice cream with fruit swirls',
    price: 50,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.4,
    reviewCount: 110,
    isVeg: true
  },
  {
    id: '72',
    name: 'Tender Coconut Ice Cream',
    description: 'Refreshing tender coconut ice cream with coconut pieces',
    price: 45,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'Desserts',
    rating: 4.5,
    reviewCount: 100,
    isVeg: true
  },
  {
    id: '73',
    name: 'Gulab Jamun',
    description: 'Soft fried milk dumplings soaked in sugar syrup',
    price: 40,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Desserts',
    rating: 4.7,
    reviewCount: 160,
    isVeg: true
  },
  {
    id: '74',
    name: 'Rasgulla',
    description: 'Soft spongy cottage cheese balls in sugar syrup',
    price: 35,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Desserts',
    rating: 4.5,
    reviewCount: 140,
    isVeg: true
  },
  {
    id: '75',
    name: 'Kheer',
    description: 'Traditional rice pudding with nuts and cardamom',
    price: 45,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Desserts',
    rating: 4.4,
    reviewCount: 100,
    isVeg: true
  },
  {
    id: '76',
    name: 'Jalebi',
    description: 'Crispy spiraled sweet soaked in sugar syrup',
    price: 30,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Desserts',
    rating: 4.6,
    reviewCount: 180,
    isVeg: true
  },
  {
    id: '77',
    name: 'Rasmalai',
    description: 'Soft cottage cheese discs in thickened milk with nuts',
    price: 50,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    category: 'Desserts',
    rating: 4.7,
    reviewCount: 150,
    isVeg: true
  }
];

// GET /api/menu - Get all menu items
router.get('/', (req, res) => {
  const { category, search, veg } = req.query;
  
  let items = [...FOOD_ITEMS];
  
  // Filter by category
  if (category && category !== 'All') {
    items = items.filter(item => item.category === category);
  }
  
  // Filter by veg/non-veg
  if (veg === 'true') {
    items = items.filter(item => item.isVeg);
  } else if (veg === 'false') {
    items = items.filter(item => !item.isVeg);
  }
  
  // Filter by search query
  if (search) {
    const searchStr = (search as string).toLowerCase();
    items = items.filter(item => 
      item.name.toLowerCase().includes(searchStr) ||
      item.description.toLowerCase().includes(searchStr)
    );
  }
  
  res.json({ items, total: items.length });
});

// GET /api/menu/categories - Get all categories
router.get('/categories', (req, res) => {
  res.json({ categories: CATEGORIES });
});

// GET /api/menu/:id - Get single item
router.get('/:id', (req, res) => {
  const item = FOOD_ITEMS.find(i => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

export default router;
