export interface LedgerEntry {
  id: string;
  driverId: string;
  date: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
  category: LedgerCategory;
  createdAt: string;
}

export type LedgerCategory =
  | 'SALARY'
  | 'ADVANCE'
  | 'FUEL'
  | 'TOLL'
  | 'PENALTY'
  | 'BONUS'
  | 'DEDUCTION'
  | 'OTHER';

export interface SalaryBreakdown {
  driverId: string;
  driverName: string;
  month: number;
  year: number;
  baseSalary: number;
  bonuses: number;
  deductions: number;
  advances: number;
  netSalary: number;
  isPaid: boolean;
  paidDate?: string;
}

export interface FuelEntry {
  id: string;
  driverId: string;
  vehicleId: string;
  tripId?: string;
  date: string;
  litres: number;
  amount: number;
  pricePerLitre: number;
  odometerReading?: number;
  receiptImageUrl?: string;
  stationName?: string;
  createdAt: string;
}

export interface FuelEntryCreate {
  vehicleId: string;
  tripId?: string;
  litres: number;
  amount: number;
  pricePerLitre: number;
  odometerReading?: number;
  stationName?: string;
  receiptImage?: string;
}

export interface TollEntry {
  id: string;
  driverId: string;
  vehicleId: string;
  tripId?: string;
  date: string;
  amount: number;
  tollName: string;
  receiptImageUrl?: string;
  createdAt: string;
}

export interface DocumentAlert {
  id: string;
  type: 'LICENSE' | 'INSURANCE' | 'FITNESS' | 'PUC' | 'PERMIT';
  entityId: string;
  entityName: string;
  expiryDate: string;
  daysRemaining: number;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXPIRED';
}
