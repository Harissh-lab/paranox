import { addDays, differenceInDays } from 'date-fns';

export type Job = {
  id: string;
  title: string;
  business: string;
  logoId: string;
  location: string;
  distance: string;
  pay: string;
  hours: string;
  type: 'Cafe' | 'Retail' | 'Pharmacy' | 'Other';
};

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Barista & Counter Staff',
    business: 'Campus Coffee Co.',
    logoId: 'cafe-logo',
    location: 'Main Street',
    distance: '5 min walk',
    pay: '₹150/hr',
    hours: '4-8 PM, Mon-Fri',
    type: 'Cafe',
  },
  {
    id: '2',
    title: 'Shelf Stocker',
    business: 'Gupta Supermarket',
    logoId: 'supermarket-logo',
    location: 'University Avenue',
    distance: '10 min walk',
    pay: '₹120/hr',
    hours: 'Weekends, 6-10 PM',
    type: 'Retail',
  },
  {
    id: '3',
    title: 'Cashier & Sales',
    business: 'The Book Nook',
    logoId: 'bookstore-logo',
    location: 'College Road',
    distance: '2 min walk',
    pay: '₹130/hr',
    hours: 'Flexible 10-15 hrs/week',
    type: 'Retail',
  },
  {
    id: '4',
    title: 'Pharmacy Assistant',
    business: 'HealthFirst Pharmacy',
    logoId: 'pharmacy-logo',
    location: 'South Campus Gate',
    distance: '15 min walk',
    pay: '₹170/hr',
    hours: 'Evenings',
    type: 'Pharmacy',
  },
];

export type Application = {
  id: string;
  jobId: string;
  status: 'Applied' | 'Viewed' | 'Interview' | 'Offered' | 'Rejected';
  appliedDate: string;
};

export const applications: Application[] = [
  { id: '1', jobId: '1', status: 'Interview', appliedDate: '2 days ago' },
  { id: '2', jobId: '2', status: 'Viewed', appliedDate: '5 days ago' },
];

export type StudentApplicant = {
    id: string;
    name: string;
    university: string;
    skills: string[];
    availability: string;
    avatarUrlId: string;
};

export const applicants: StudentApplicant[] = [
    {
        id: 's1',
        name: 'Anya Sharma',
        university: 'City Engineering College',
        skills: ['Communication', 'Teamwork', 'Cash Handling'],
        availability: 'Mon-Fri 4 PM - 9 PM, Weekends free',
        avatarUrlId: 'avatar-student'
    },
    {
        id: 's2',
        name: 'Rohan Verma',
        university: 'State Arts University',
        skills: ['Customer Service', 'Problem Solving'],
        availability: 'Mon, Wed, Fri 10 AM - 2 PM',
        avatarUrlId: 'avatar-student'
    }
];

export type UserRole = 'student' | 'business' | 'customer';

const today = new Date();

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  business: string;
  stock: number;
  expiryDate: Date;
};

export const products: Product[] = [
  { id: 'p1', name: 'Fresh Apples', description: 'Crisp and juicy, locally sourced.', price: 150, imageId: 'product-apples', business: 'Gupta Supermarket', stock: 20, expiryDate: addDays(today, 10) },
  { id: 'p2', name: 'Whole Wheat Bread', description: 'Bakery-fresh whole wheat loaf.', price: 50, imageId: 'bread-deal', business: 'Campus Coffee Co.', stock: 15, expiryDate: addDays(today, 3) },
  { id: 'p3', name: 'Instant Noodles', description: 'Quick and easy meal for late nights.', price: 20, imageId: 'product-noodles', business: 'Gupta Supermarket', stock: 50, expiryDate: addDays(today, 90) },
  { id: 'p4', name: 'Cold Brew Coffee', description: 'Smooth, rich, and ready to drink.', price: 120, imageId: 'product-coffee', business: 'Campus Coffee Co.', stock: 30, expiryDate: addDays(today, 14) },
  { id: 'p5', name: 'Classic Notebook', description: 'A5 size, 200 ruled pages.', price: 80, imageId: 'product-notebook', business: 'The Book Nook', stock: 40, expiryDate: addDays(today, 365) },
  { id: 'p6', name: 'Pain Relief Balm', description: 'Effective relief for headaches and body aches.', price: 45, imageId: 'product-balm', business: 'HealthFirst Pharmacy', stock: 25, expiryDate: addDays(today, 180) },
  { id: 'p7', name: 'Organic Milk (1L)', description: '1L carton of fresh organic milk.', price: 70, imageId: 'product-milk', business: 'Gupta Supermarket', stock: 12, expiryDate: addDays(today, 1) },
  { id: 'p8', name: 'Ballpoint Pens', description: 'Pack of 5, smooth writing.', price: 30, imageId: 'product-pens', business: 'The Book Nook', stock: 60, expiryDate: addDays(today, 365) },
  { id: 'p9', name: 'Yogurt Cups', description: 'Assorted fruit yogurt cups.', price: 40, imageId: 'product-yogurt', business: 'Gupta Supermarket', stock: 24, expiryDate: addDays(today, 6) },
  { id: 'p10', name: 'Cheddar Cheese Block', description: '200g block of sharp cheddar.', price: 250, imageId: 'product-cheese', business: 'Gupta Supermarket', stock: 8, expiryDate: addDays(today, 2) },
];


export type Deal = {
  id: string;
  title: string;
  business: string;
  imageId: string;
  originalPrice: number;
  dealPrice: number;
  endsIn: string;
  expiryDate: Date;
  quantity: number;
};

export const deals: Deal[] = [
    { id: 'd1', title: 'Day-Old Croissants', business: 'Campus Coffee Co.', imageId: 'deal-croissant', originalPrice: 100, dealPrice: 50, endsIn: '2h', expiryDate: addDays(today, -1), quantity: 10 },
    { id: 'd2', title: 'Ripe Bananas', business: 'Gupta Supermarket', imageId: 'deal-bananas', originalPrice: 60, dealPrice: 30, endsIn: '4h', expiryDate: today, quantity: 20 },
    { id: 'd3', title: 'Veggie Sandwiches', business: 'Campus Coffee Co.', imageId: 'deal-sandwich', originalPrice: 120, dealPrice: 70, endsIn: '1h', expiryDate: today, quantity: 5 },
    { id: 'd4', title: 'Organic Milk (1L)', business: 'Gupta Supermarket', imageId: 'product-milk', originalPrice: 70, dealPrice: 40, endsIn: '1d', expiryDate: addDays(today, 1), quantity: 12 },

];

export function getExpiryStatus(expiryDate: Date): 'safe' | 'nearing' | 'expired' {
    const daysUntilExpiry = differenceInDays(expiryDate, new Date());
    if (daysUntilExpiry < 0) return 'expired';
    if (daysUntilExpiry <= 2) return 'nearing';
    return 'safe';
}
