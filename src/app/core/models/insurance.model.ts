export interface InsuranceService {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  route?: string;
}

export interface InsuranceCategory {
  id: string;
  name: string;
  description: string;
  services: InsuranceService[];
}
