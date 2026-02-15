export * from './auth';
export * from './requests';

export interface MenuItem {
  path: string;
  label: string;
  icon: React.ComponentType;
  permissions?: string[];
}