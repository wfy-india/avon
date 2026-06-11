export interface Product {
  id: number;
  name: string;
  image: string; // filename under /public/products
  description: string;
  price: number; // price per box in INR
  moq: number; // minimum order quantity
  division?: string; // pharmaceutical division
}

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Paracetamol 500mg Tablet',
    image: '/products/paracetamol.jpg',
    description: 'Effective pain relief and fever reduction.',
    price: 120,
    moq: 100,
    division: 'general',
  },
  {
    id: 2,
    name: 'Amoxicillin 250mg Capsule',
    image: '/products/amoxicillin.jpg',
    description: 'Broad‑spectrum antibiotic for infections.',
    price: 250,
    moq: 50,
    division: 'general',
  },
  {
    id: 3,
    name: 'Vitamin C 1000mg Tablet',
    image: '/products/vitamin-c.jpg',
    description: 'Immune‑support supplement with high potency.',
    price: 180,
    moq: 200,
    division: 'general',
  },
  {
    id: 4,
    name: 'Salbutamol Inhaler',
    image: '/products/salbutamol.jpg',
    description: 'Bronchodilator for quick relief of asthma symptoms.',
    price: 320,
    moq: 30,
    division: 'general',
  },
  {
    id: 5,
    name: 'Cough Syrup 100ml',
    image: '/products/cough-syrup.jpg',
    description: 'Soothing syrup for cough relief.',
    price: 150,
    moq: 80,
    division: 'pediatric',
  },
  {
    id: 6,
    name: 'Calcium Tablets 500mg',
    image: '/products/calcium.jpg',
    description: 'Bone health supplement with high calcium content.',
    price: 220,
    moq: 120,
    division: 'orthopedic',
  },
  {
    id: 7,
    name: 'Insulin Injection Pen',
    image: '/products/insulin.jpg',
    description: 'Fast‑acting insulin for diabetic patients.',
    price: 850,
    moq: 10,
    division: 'cardiac',
  },
  {
    id: 8,
    name: 'Eye Drops 10ml',
    image: '/products/eye-drops.jpg',
    description: 'Lubricating eye drops for irritation relief.',
    price: 95,
    moq: 50,
    division: 'general',
  },
];
