
export type ComponentCategory = 'CPU' | 'Motherboard' | 'RAM' | 'GPU' | 'Storage' | 'PSU' | 'Case';

export interface PCComponent {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: ComponentCategory;
  image: string;
  specs: Record<string, string | number>;
  compatibility?: {
    socket?: string;
    chipset?: string;
    wattage?: number;
    size?: 'ATX' | 'Micro-ATX' | 'Mini-ITX';
  };
}

export interface BuildState {
  CPU?: PCComponent;
  Motherboard?: PCComponent;
  RAM?: PCComponent;
  GPU?: PCComponent;
  Storage?: PCComponent;
  PSU?: PCComponent;
  Case?: PCComponent;
}

export interface CompatibilityError {
  category: ComponentCategory;
  message: string;
  severity: 'error' | 'warning';
}
