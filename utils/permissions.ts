import type { UserRole } from '../types/api';

type Feature =
  | 'view_fleet_map'
  | 'view_all_drivers'
  | 'view_all_trips'
  | 'assign_trip'
  | 'view_camera'
  | 'process_salary'
  | 'mark_salary_paid'
  | 'view_all_ledgers'
  | 'view_own_ledger'
  | 'view_own_salary'
  | 'start_trip'
  | 'add_fuel'
  | 'add_toll'
  | 'upload_document'
  | 'view_reports'
  | 'manage_documents';

const rolePermissions: Record<UserRole, Feature[]> = {
  DRIVER: [
    'view_own_ledger',
    'view_own_salary',
    'start_trip',
    'add_fuel',
    'add_toll',
    'upload_document',
  ],
  MANAGER: [
    'view_fleet_map',
    'view_all_drivers',
    'view_all_trips',
    'assign_trip',
    'view_camera',
    'view_all_ledgers',
    'view_reports',
    'manage_documents',
    'process_salary',
  ],
  ADMIN: [
    'view_fleet_map',
    'view_all_drivers',
    'view_all_trips',
    'assign_trip',
    'view_camera',
    'process_salary',
    'mark_salary_paid',
    'view_all_ledgers',
    'view_reports',
    'manage_documents',
  ],
  ACCOUNTANT: [
    'view_all_ledgers',
    'view_all_drivers',
    'process_salary',
    'mark_salary_paid',
    'view_reports',
  ],
};

export function hasPermission(role: UserRole, feature: Feature): boolean {
  return rolePermissions[role]?.includes(feature) ?? false;
}

export function canAccessRoute(role: UserRole, routeGroup: string): boolean {
  switch (routeGroup) {
    case '(driver)':
      return role === 'DRIVER';
    case '(manager)':
      return role === 'MANAGER' || role === 'ADMIN';
    case '(accountant)':
      return role === 'ACCOUNTANT';
    default:
      return true;
  }
}
