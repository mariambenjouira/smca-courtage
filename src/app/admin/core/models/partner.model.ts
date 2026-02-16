export interface Partner {
  id: string;
  name: string;
  type: string;
  logo: string;
  description: string;
  website?: string;
  active: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt?: Date;
}