
import { PCComponent, ComponentCategory } from './types';

export const COMPONENTS: PCComponent[] = [
  // CPUs
  {
    id: 'cpu-1',
    name: 'Core i5-13600K',
    brand: 'Intel',
    price: 319.99,
    category: 'CPU',
    image: 'https://picsum.photos/seed/cpu1/400/300',
    specs: { Cores: 14, Threads: 20, Clock: '3.5 GHz' },
    compatibility: { socket: 'LGA1700', wattage: 125 }
  },
  {
    id: 'cpu-2',
    name: 'Ryzen 7 7800X3D',
    brand: 'AMD',
    price: 449.00,
    category: 'CPU',
    image: 'https://picsum.photos/seed/cpu2/400/300',
    specs: { Cores: 8, Threads: 16, Clock: '4.2 GHz' },
    compatibility: { socket: 'AM5', wattage: 120 }
  },
  {
    id: 'cpu-3',
    name: 'Core i9-14900K',
    brand: 'Intel',
    price: 589.99,
    category: 'CPU',
    image: 'https://picsum.photos/seed/cpu3/400/300',
    specs: { Cores: 24, Threads: 32, Clock: '3.2 GHz' },
    compatibility: { socket: 'LGA1700', wattage: 150 }
  },

  // Motherboards
  {
    id: 'mobo-1',
    name: 'Z790 AORUS ELITE AX',
    brand: 'Gigabyte',
    price: 249.99,
    category: 'Motherboard',
    image: 'https://picsum.photos/seed/mobo1/400/300',
    specs: { Chipset: 'Z790', FormFactor: 'ATX' },
    compatibility: { socket: 'LGA1700', size: 'ATX' }
  },
  {
    id: 'mobo-2',
    name: 'B650 GAMING X AX',
    brand: 'Gigabyte',
    price: 189.99,
    category: 'Motherboard',
    image: 'https://picsum.photos/seed/mobo2/400/300',
    specs: { Chipset: 'B650', FormFactor: 'ATX' },
    compatibility: { socket: 'AM5', size: 'ATX' }
  },

  // RAM
  {
    id: 'ram-1',
    name: 'Vengeance RGB 32GB',
    brand: 'Corsair',
    price: 114.99,
    category: 'RAM',
    image: 'https://picsum.photos/seed/ram1/400/300',
    specs: { Capacity: '32GB', Speed: '6000MHz', Type: 'DDR5' },
    compatibility: { wattage: 10 }
  },
  {
    id: 'ram-2',
    name: 'Trident Z5 Neo 64GB',
    brand: 'G.Skill',
    price: 209.99,
    category: 'RAM',
    image: 'https://picsum.photos/seed/ram2/400/300',
    specs: { Capacity: '64GB', Speed: '6400MHz', Type: 'DDR5' },
    compatibility: { wattage: 15 }
  },

  // GPUs
  {
    id: 'gpu-1',
    name: 'RTX 4070 Ti Super',
    brand: 'NVIDIA',
    price: 799.99,
    category: 'GPU',
    image: 'https://picsum.photos/seed/gpu1/400/300',
    specs: { VRAM: '16GB', CoreClock: '2.34 GHz' },
    compatibility: { wattage: 285 }
  },
  {
    id: 'gpu-2',
    name: 'RX 7900 XTX',
    brand: 'AMD',
    price: 939.99,
    category: 'GPU',
    image: 'https://picsum.photos/seed/gpu2/400/300',
    specs: { VRAM: '24GB', CoreClock: '2.3 GHz' },
    compatibility: { wattage: 355 }
  },
  {
    id: 'gpu-3',
    name: 'RTX 4090',
    brand: 'NVIDIA',
    price: 1699.99,
    category: 'GPU',
    image: 'https://picsum.photos/seed/gpu3/400/300',
    specs: { VRAM: '24GB', CoreClock: '2.23 GHz' },
    compatibility: { wattage: 450 }
  },

  // Storage
  {
    id: 'ssd-1',
    name: '980 Pro 1TB',
    brand: 'Samsung',
    price: 99.99,
    category: 'Storage',
    image: 'https://picsum.photos/seed/ssd1/400/300',
    specs: { Type: 'NVMe Gen4', Read: '7000MB/s' },
    compatibility: { wattage: 5 }
  },
  {
    id: 'ssd-2',
    name: '990 Pro 2TB',
    brand: 'Samsung',
    price: 169.99,
    category: 'Storage',
    image: 'https://picsum.photos/seed/ssd2/400/300',
    specs: { Type: 'NVMe Gen4', Read: '7450MB/s' },
    compatibility: { wattage: 8 }
  },

  // PSUs
  {
    id: 'psu-1',
    name: 'RM750e 750W',
    brand: 'Corsair',
    price: 99.99,
    category: 'PSU',
    image: 'https://picsum.photos/seed/psu1/400/300',
    specs: { Wattage: '750W', Rating: '80+ Gold' },
    compatibility: { wattage: 750 }
  },
  {
    id: 'psu-2',
    name: 'RM1000x 1000W',
    brand: 'Corsair',
    price: 179.99,
    category: 'PSU',
    image: 'https://picsum.photos/seed/psu2/400/300',
    specs: { Wattage: '1000W', Rating: '80+ Gold' },
    compatibility: { wattage: 1000 }
  },

  // Cases
  {
    id: 'case-1',
    name: '4000D Airflow',
    brand: 'Corsair',
    price: 104.99,
    category: 'Case',
    image: 'https://picsum.photos/seed/case1/400/300',
    specs: { Type: 'Mid Tower', Fans: 2 },
    compatibility: { size: 'ATX' }
  },
  {
    id: 'case-2',
    name: 'H9 Flow',
    brand: 'NZXT',
    price: 159.99,
    category: 'Case',
    image: 'https://picsum.photos/seed/case2/400/300',
    specs: { Type: 'Dual Chamber', Fans: 4 },
    compatibility: { size: 'ATX' }
  }
];

export const CATEGORIES: ComponentCategory[] = [
  'CPU',
  'Motherboard',
  'RAM',
  'GPU',
  'Storage',
  'PSU',
  'Case'
];
