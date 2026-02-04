
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface Measurements {
  bust: string;
  waist: string;
  hip: string;
  shoulder: string;
  fullLength: string;
  sleeveLength: string;
}

export interface CustomOrder {
  id: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed';
  personalDetails: {
    fullName: string;
    phone: string;
    email: string;
  };
  productName: string; // The base product being customized
  measurements: Measurements;
  customization: {
    fabric: string;
    color: string;
    neckDesign: string;
    sleeveStyle: string;
    lining: boolean;
    notes: string;
    referenceImage?: string; // Base64 string for demo purposes
  };
}

export const FABRIC_OPTIONS = ['Cotton Silk', 'Georgette', 'Chiffon', 'Raw Silk', 'Velvet', 'Organza', 'Linen'];
export const NECK_OPTIONS = ['Round Neck', 'V-Neck', 'Boat Neck', 'Collar Neck', 'Sweetheart', 'Square'];
export const SLEEVE_OPTIONS = ['Sleeveless', 'Short Sleeve', 'Elbow Length', '3/4 Sleeve', 'Full Sleeve', 'Bell Sleeve'];
