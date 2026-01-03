
import React from 'react';
import { 
  LayoutDashboard, 
  Target, 
  BrainCircuit, 
  FileText,
  Briefcase,
  PieChart,
  Crown,
  UserCog,
  Settings,
  Receipt,
  FileSpreadsheet,
  Package
} from 'lucide-react';
import { AppPermission } from './types';

export const COLORS = {
  primary: '#4f46e5',
  secondary: '#10b981',
  accent: '#f59e0b',
  danger: '#ef4444',
  background: '#f8fafc'
};

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  requiredPermission: AppPermission;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: <LayoutDashboard size={20} />, requiredPermission: 'VIEW_DASHBOARD' },
  { id: 'owners', label: 'إدارة الملاك', icon: <Crown size={20} />, requiredPermission: 'MANAGE_OWNERS' },
  { id: 'tenders', label: 'المناقصات', icon: <Briefcase size={20} />, requiredPermission: 'MANAGE_TENDERS' },
  { id: 'quotations', label: 'عروض الأسعار', icon: <FileSpreadsheet size={20} />, requiredPermission: 'MANAGE_SALES' },
  { id: 'centers', label: 'مراكز التكلفة', icon: <Target size={20} />, requiredPermission: 'MANAGE_COST_CENTERS' },
  { id: 'inventory', label: 'المخازن', icon: <Package size={20} />, requiredPermission: 'MANAGE_INVENTORY' },
  { id: 'sales', label: 'الفواتير الإلكترونية', icon: <Receipt size={20} />, requiredPermission: 'MANAGE_SALES' },
  { id: 'invoices', label: 'سندات الصرف', icon: <FileText size={20} />, requiredPermission: 'MANAGE_EXPENSES' },
  { id: 'reports', label: 'التقارير المالية', icon: <PieChart size={20} />, requiredPermission: 'VIEW_REPORTS' },
  { id: 'users', label: 'إدارة المستخدمين', icon: <UserCog size={20} />, requiredPermission: 'MANAGE_USERS' },
  { id: 'ai-insight', label: 'التحليل الذكي', icon: <BrainCircuit size={20} />, requiredPermission: 'USE_AI' },
  { id: 'settings', label: 'إعدادات النظام', icon: <Settings size={20} />, requiredPermission: 'MANAGE_SETTINGS' },
];

export const TRANSACTION_CATEGORIES = {
  EXPENSE: ['مشتريات خامات', 'رواتب وأجور', 'إيجارات ومرافق', 'صيانة دورية', 'بدلات انتقال'],
  REVENUE: ['إيراد تشغيل', 'مبيعات خارجية', 'خدمات دعم فني', 'عمولات تسويقية']
};