
export type TransactionType = 'EXPENSE' | 'REVENUE';
export type CenterStatus = 'ON_TRACK' | 'AT_RISK' | 'OVER_BUDGET' | 'TENDER_STAGED';
export type CenterType = 'TENDER' | 'EQUIPMENT' | 'SUPPLY' | 'GENERAL';
export type AccountCategory = 'ASSETS' | 'LIABILITIES' | 'EQUITY' | 'REVENUE' | 'EXPENSES';
export type InvoiceStatus = 'PAID' | 'PARTIAL' | 'UNPAID' | 'DRAFT' | 'CANCELLED';
export type InvoiceType = 'SALE' | 'PURCHASE';
export type PartnerType = 'SUPPLIER' | 'CLIENT' | 'SUBCONTRACTOR';

export type UserRole = 'SUPER_ADMIN' | 'MANAGER' | 'ACCOUNTANT' | 'ENGINEER' | 'CUSTOM';

export type AppPermission = 
  | 'VIEW_DASHBOARD'
  | 'MANAGE_OWNERS'
  | 'MANAGE_TENDERS'
  | 'MANAGE_COST_CENTERS'
  | 'MANAGE_EXPENSES'
  | 'MANAGE_SALES'
  | 'MANAGE_INVENTORY'
  | 'VIEW_REPORTS'
  | 'MANAGE_USERS'
  | 'USE_AI'
  | 'MANAGE_SETTINGS';

export interface AppSettings {
  companyName: string;
  companySlogan: string;
  taxNumber: string;
  commercialRecord: string;
  address: string;
  phone: string;
  email: string;
  currency: string;
  vatRate: number;
  fiscalYearStart: string;
  aiIntensity: 'CONSERVATIVE' | 'BALANCED' | 'CREATIVE';
  notificationsEnabled: boolean;
  theme: 'LIGHT' | 'DARK' | 'PREMIUM';
}

export interface User {
  id: string;
  name: string;
  username: string;
  password?: string;
  role: UserRole;
  permissions: AppPermission[];
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface CostCenter {
  id: string;
  name: string;
  code: string;
  type: CenterType;
  parentId?: string;
  budget: number;
  spent: number;
  revenue: number;
  category: string;
  tags: string[];
  description: string;
  status: CenterStatus;
  createdAt: string;
  currency: string;
  targetProfitMargin: number;
  tenderId?: string | number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  type: InvoiceType;
  partnerId?: string;
  partnerName: string; 
  date: string;
  items: InvoiceItem[];
  subTotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  status: InvoiceStatus;
  costCenterId: string;
  paymentAccountId: string;
  expenseAccountId?: string;
  revenueAccountId?: string;
  isEInvoiced?: boolean;
  qrCodeData?: string;
  notes?: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  total: number;
}

export interface Owner { id: string; name: string; sharePercentage: number; initialCapital: number; totalDrawings: number; joinDate: string; }
export interface OwnerTransaction { id: string; ownerId: string; amount: number; type: 'INVESTMENT' | 'DRAWING' | 'PROFIT_DISTRIBUTION'; date: string; description: string; }
export interface DashboardStats { totalBudget: number; totalSpent: number; totalRevenue: number; activeCostCenters: number; }
export type TenderStatus = 'PREPARING' | 'SUBMITTED' | 'TECH_EVALUATION' | 'INITIAL_AWARD' | 'WON' | 'LOST' | 'CANCELED';
export interface Attachment { id: string; name: string; url: string; type: string; }
export interface QuotationItem { id: string; description: string; quantity: number; unitPrice: number; total: number; }
export interface Quotation { id: string; supplierName: string; value: number; subTotal: number; taxRate: number; taxAmount: number; discountAmount: number; date: string; deliveryDuration: string; validityPeriod: string; paymentTerms: string; notes: string; items: QuotationItem[]; costCenterId?: string; }
export interface Partner { id: string; name: string; code: string; type: PartnerType; contactPerson?: string; email?: string; phone?: string; address?: string; taxNumber?: string; commercialRecord?: string; status: 'ACTIVE' | 'INACTIVE'; attachments: Attachment[]; balance: number; rating: number; createdAt: string; }
export interface Tender { id: string; referenceNumber: string; title: string; clientName: string; status: TenderStatus; bidValue: number; category?: string; description?: string; attachments?: Attachment[]; quotations?: Quotation[]; documentPrice?: number; bidBondAmount?: number; finalBondAmount?: number; costCenterId?: string; }
export interface JournalEntry { id: string; code?: string; date: string; description: string; }
export interface Transaction { id: string; costCenterId: string; amount: number; type: TransactionType; category: string; description: string; date: string; }
export interface Account { id: string; code: string; name: string; category: AccountCategory; parentId?: string; balance: number; }

// --- Inventory Module Types ---
export interface Warehouse {
  id: string;
  name: string;
  location?: string;
}

export interface InventoryItem {
  id: string;
  sku: string; // Stock Keeping Unit
  name: string;
  description?: string;
  category: string; // e.g., 'Raw Materials', 'Finished Goods'
  unit: 'unit' | 'kg' | 'liter' | 'meter';
  quantity: number; // Total stock across all warehouses
  reorderLevel: number;
  averageCost: number;
  supplierId?: string; // Link to Partner
  imageUrl?: string;
  lastUpdated: string;
}

export interface StockTransaction {
  id: string;
  itemId: string;
  warehouseId: string;
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'RETURN';
  quantity: number;
  cost?: number; // Cost per unit for 'IN' transactions
  date: string;
  notes?: string;
  relatedInvoiceId?: string;
}
