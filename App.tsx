
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CostCenterModule from './components/CostCenterModule';
import AccountingModule from './components/AccountingModule';
import TenderModule from './components/TenderModule';
import QuotationModule from './components/QuotationModule';
import OwnersModule from './components/OwnersModule';
import UserManagementModule from './components/UserManagementModule';
import EInvoicingModule from './components/EInvoicingModule';
import AIInsight from './components/AIService';
import ReportsModule from './components/ReportsModule';
import SettingsModule from './components/SettingsModule';
import InventoryModule from './components/InventoryModule';
import { 
  CostCenter, DashboardStats, Account, Invoice, Tender, User, Owner, 
  OwnerTransaction, AppSettings, Partner, Quotation, TenderStatus, 
  Warehouse, InventoryItem, StockTransaction 
} from './types';
import { ShieldCheck } from 'lucide-react';

const DEFAULT_SETTINGS: AppSettings = {
  companyName: 'إمداد للحلول الهندسية والتوريدات',
  companySlogan: 'الريادة في التوريدات وصيانة المحطات المركزية',
  taxNumber: '450-123-889',
  commercialRecord: '102030',
  address: 'القاهرة، التجمع الخامس، مجمع البنوك',
  phone: '02-25566778',
  email: 'ops@emdad-engineering.com',
  currency: 'ج.م',
  vatRate: 14,
  fiscalYearStart: '2024-01-01',
  aiIntensity: 'BALANCED',
  notificationsEnabled: true,
  theme: 'PREMIUM'
};

const INITIAL_USERS: User[] = [
  { 
    id: 'u-1', 
    name: 'المدير العام', 
    username: 'admin', 
    password: '123',
    role: 'SUPER_ADMIN', 
    permissions: ['VIEW_DASHBOARD', 'MANAGE_OWNERS', 'MANAGE_TENDERS', 'MANAGE_COST_CENTERS', 'MANAGE_INVENTORY', 'MANAGE_EXPENSES', 'MANAGE_SALES', 'VIEW_REPORTS', 'MANAGE_USERS', 'USE_AI', 'MANAGE_SETTINGS'],
    isActive: true, 
    createdAt: '2023-01-01' 
  }
];

const INITIAL_ACCOUNTS: Account[] = [
  { id: 'a1', code: '1101', name: 'الخزينة الرئيسية - مصر', category: 'ASSETS', balance: 4500000 },
  { id: 'a2', code: '1102', name: 'البنك التجاري الدولي CIB', category: 'ASSETS', balance: 12800000 },
];

const INITIAL_CENTERS: CostCenter[] = [
  { id: 'c-1', name: 'الإدارة العامة والمقر الرئيسي', code: 'HQ-001', type: 'GENERAL', budget: 1000000, spent: 450000, revenue: 0, category: 'إدارة', tags: ['ثابت'], description: 'مصاريف المقر والرواتب الإدارية', status: 'ON_TRACK', createdAt: '2024-01-01', currency: 'ج.م', targetProfitMargin: 0 },
  { id: 'c-2', name: 'مشروع إنشاء محطة رفع العلمين', code: 'PRJ-ALM-24', type: 'TENDER', budget: 8500000, spent: 3200000, revenue: 4800000, category: 'مقاولات', tags: ['حكومي'], description: 'توريد وتركيب طلمبات الرفع المركزية', status: 'ON_TRACK', createdAt: '2024-02-15', currency: 'ج.م', targetProfitMargin: 25 },
];

const INITIAL_PARTNERS: Partner[] = [
  { id: 'p-1', name: 'السويدي للكابلات والكهرباء', code: 'SUP-001', type: 'SUPPLIER', status: 'ACTIVE', attachments: [], balance: -150000, rating: 5, createdAt: '2024-01-10' },
  { id: 'p-2', name: 'الهيئة القومية لمياه الشرب', code: 'CLI-001', type: 'CLIENT', status: 'ACTIVE', attachments: [], balance: 1200000, rating: 4, createdAt: '2024-01-15' },
];

const INITIAL_TENDERS: Tender[] = [
  { id: 't-1', referenceNumber: 'TND-2024-501', title: 'توريد قطع غيار طلمبات محطة مياه العبور', clientName: 'شركة مياه القاهرة', status: 'SUBMITTED', bidValue: 2450000, category: 'توريدات عمومية', bidBondAmount: 49000, documentPrice: 1500 },
  { id: 't-2', referenceNumber: 'TND-2024-502', title: 'صيانة المحولات الكهربائية بميناء الإسكندرية', clientName: 'هيئة ميناء الإسكندرية', status: 'PREPARING', bidValue: 1800000, category: 'صيانة وتشغيل', bidBondAmount: 36000, documentPrice: 1000 },
];

const INITIAL_QUOTATIONS: Quotation[] = [
  { 
    id: 'q-1', supplierName: 'شركة النصر للمسبوكات', value: 850000, subTotal: 745614, taxRate: 14, taxAmount: 104386, discountAmount: 0, 
    date: '2024-03-01', deliveryDuration: '15 يوم', validityPeriod: '30 يوم', paymentTerms: 'نقداً', notes: 'عرض سعر خاص بمناقصة محطة مياه العبور', 
    items: [{ id: 'itm-1', description: 'توريد صمامات قطر 12 بوصة', quantity: 10, unitPrice: 74561, total: 745610 }],
    costCenterId: 'c-2'
  }
];

const INITIAL_OWNERS: Owner[] = [
  { id: 'ow-1', name: 'م. أحمد إبراهيم', sharePercentage: 60, initialCapital: 6000000, totalDrawings: 250000, joinDate: '2023-01-01' },
  { id: 'ow-2', name: 'أ. محمد علي', sharePercentage: 40, initialCapital: 4000000, totalDrawings: 120000, joinDate: '2023-01-01' },
];

const INITIAL_OWNER_TXS: OwnerTransaction[] = [
  { id: 'ot-1', ownerId: 'ow-1', amount: 250000, type: 'DRAWING', date: '2024-02-01', description: 'مسحوبات جارية شخصية' },
  { id: 'ot-2', ownerId: 'ow-2', amount: 120000, type: 'DRAWING', date: '2024-02-15', description: 'دفعة تحت حساب الأرباح' },
];

const INITIAL_INVOICES: Invoice[] = [
  { 
    id: 'inv-1', invoiceNumber: 'EXP-1001', type: 'PURCHASE', partnerName: 'السويدي للكابلات', date: '2024-03-10T10:00',
    items: [{ description: 'كابلات نحاسية 16مم للموقع', quantity: 500, unitPrice: 150, taxRate: 0, total: 75000 }],
    subTotal: 75000, taxAmount: 0, discountAmount: 0, totalAmount: 75000, paidAmount: 75000, status: 'PAID',
    costCenterId: 'c-2', paymentAccountId: 'a2'
  },
  { 
    id: 'inv-2', invoiceNumber: 'EXP-1002', type: 'PURCHASE', partnerName: 'إيجار معدات النور', date: '2024-03-12T14:30',
    items: [{ description: 'إيجار ونش شوكة لمدة أسبوع', quantity: 1, unitPrice: 12500, taxRate: 0, total: 12500 }],
    subTotal: 12500, taxAmount: 0, discountAmount: 0, totalAmount: 12500, paidAmount: 12500, status: 'PAID',
    costCenterId: 'c-2', paymentAccountId: 'a1'
  },
  { 
    id: 'inv-3', invoiceNumber: 'EXP-1003', type: 'PURCHASE', partnerName: 'رواتب موظفين', date: '2024-03-01T09:00',
    items: [{ description: 'رواتب المهندسين بالمقر الرئيسي', quantity: 1, unitPrice: 450000, taxRate: 0, total: 450000 }],
    subTotal: 450000, taxAmount: 0, discountAmount: 0, totalAmount: 450000, paidAmount: 450000, status: 'PAID',
    costCenterId: 'c-1', paymentAccountId: 'a2'
  }
];

const INITIAL_WAREHOUSES: Warehouse[] = [
  { id: 'wh-1', name: 'المخزن الرئيسي', location: 'المقر الرئيسي' }
];

const INITIAL_INVENTORY_ITEMS: InventoryItem[] = [
  { id: 'item-1', sku: 'CAB-CU-16', name: 'كابل نحاس 16مم', category: 'مواد كهربائية', unit: 'meter', quantity: 500, reorderLevel: 100, averageCost: 150, supplierId: 'p-1', lastUpdated: new Date().toISOString() },
  { id: 'item-2', sku: 'VAL-CI-12', name: 'صمام فراشة 12 بوصة', category: 'مهمات ميكانيكية', unit: 'unit', quantity: 20, reorderLevel: 5, averageCost: 75000, lastUpdated: new Date().toISOString() },
];

const INITIAL_STOCK_TRANSACTIONS: StockTransaction[] = [
    { id: 'st-1', itemId: 'item-1', warehouseId: 'wh-1', type: 'IN', quantity: 500, cost: 150, date: new Date().toISOString(), notes: 'رصيد افتتاحي' }
];


const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]);
  const [centers, setCenters] = useState<CostCenter[]>(INITIAL_CENTERS);
  const [owners, setOwners] = useState<Owner[]>(INITIAL_OWNERS);
  const [ownerTxs, setOwnerTxs] = useState<OwnerTransaction[]>(INITIAL_OWNER_TXS);
  const [tenders, setTenders] = useState<Tender[]>(INITIAL_TENDERS); 
  const [quotations, setQuotations] = useState<Quotation[]>(INITIAL_QUOTATIONS);
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [partners, setPartners] = useState<Partner[]>(INITIAL_PARTNERS);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(INITIAL_INVENTORY_ITEMS);
  const [stockTransactions, setStockTransactions] = useState<StockTransaction[]>(INITIAL_STOCK_TRANSACTIONS);
  const [warehouses, setWarehouses] = useState<Warehouse[]>(INITIAL_WAREHOUSES);

  useEffect(() => {
    const savedSettings = localStorage.getItem('erp_settings_v1');
    const savedInvoices = localStorage.getItem('erp_invoices_v24');
    const savedCenters = localStorage.getItem('erp_centers_v24');
    const savedTenders = localStorage.getItem('erp_tenders_v24');
    const savedPartners = localStorage.getItem('erp_partners_v24');
    const savedQuotations = localStorage.getItem('erp_quotations_v24');
    const savedOwners = localStorage.getItem('erp_owners_v24');
    const savedOwnerTxs = localStorage.getItem('erp_ownertxs_v24');
    const savedItems = localStorage.getItem('erp_inventory_items_v1');
    const savedTxs = localStorage.getItem('erp_stock_txs_v1');

    if (savedSettings) setSettings(JSON.parse(savedSettings));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    if (savedCenters) setCenters(JSON.parse(savedCenters));
    if (savedTenders) setTenders(JSON.parse(savedTenders));
    if (savedPartners) setPartners(JSON.parse(savedPartners));
    if (savedQuotations) setQuotations(JSON.parse(savedQuotations));
    if (savedOwners) setOwners(JSON.parse(savedOwners));
    if (savedOwnerTxs) setOwnerTxs(JSON.parse(savedOwnerTxs));
    if (savedItems) setInventoryItems(JSON.parse(savedItems));
    if (savedTxs) setStockTransactions(JSON.parse(savedTxs));
  }, []);

  const stats = useMemo<DashboardStats>(() => ({
    totalBudget: centers.reduce((acc, c) => acc + (c.budget || 0), 0),
    totalSpent: centers.reduce((acc, c) => acc + (c.spent || 0), 0),
    totalRevenue: centers.reduce((acc, c) => acc + (c.revenue || 0), 0),
    activeCostCenters: centers.length,
  }), [centers]);

  const saveToLocal = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const handleAddStockTransaction = (tx: StockTransaction) => {
    // تحديث كمية الصنف وتكلفته المتوسطة
    const newItems = inventoryItems.map(item => {
      if (item.id === tx.itemId) {
        const currentQuantity = item.quantity || 0;
        const newQuantity = (tx.type === 'IN' || tx.type === 'RETURN') 
          ? currentQuantity + tx.quantity 
          : currentQuantity - tx.quantity;

        // تحديث متوسط التكلفة فقط عند الإضافة للمخزن بتكلفة محددة
        const newCost = (tx.type === 'IN' && tx.cost) 
          ? ((item.averageCost * currentQuantity) + (tx.cost * tx.quantity)) / (currentQuantity + tx.quantity) 
          : item.averageCost;

        return { ...item, quantity: newQuantity, averageCost: isNaN(newCost) ? item.averageCost : newCost, lastUpdated: new Date().toISOString() };
      }
      return item;
    });
    setInventoryItems(newItems);
    saveToLocal('erp_inventory_items_v1', newItems);

    const newTxs = [...stockTransactions, tx];
    setStockTransactions(newTxs);
    saveToLocal('erp_stock_txs_v1', newTxs);
  };


  const handleUpdateQuotation = (q: Quotation) => {
    const newQuotes = [...quotations, q];
    setQuotations(newQuotes);
    saveToLocal('erp_quotations_v24', newQuotes);
  };

  const handleAwardTender = (tender: Tender) => {
    const existingCenter = centers.find(c => c.tenderId === tender.id);
    if (existingCenter) {
      alert('هذه المناقصة مرتبطة بالفعل بمركز تكلفة.');
      setActiveTab('centers');
      return;
    }

    const newCenter: CostCenter = {
      id: `cc-${tender.id}`,
      name: `مشروع: ${tender.title}`,
      code: `PRJ-${tender.referenceNumber}`,
      type: 'TENDER',
      budget: tender.bidValue,
      spent: tender.documentPrice || 0,
      revenue: 0,
      category: tender.category || 'مقاولات',
      tags: [tender.clientName],
      description: `مركز تكلفة تم إنشاؤه من مناقصة "${tender.title}" الموجهة إلى ${tender.clientName}.`,
      status: 'ON_TRACK',
      createdAt: new Date().toISOString(),
      currency: settings.currency,
      targetProfitMargin: 20,
      tenderId: tender.id
    };

    const newCenters = [...centers, newCenter];
    const updatedTenders = tenders.filter(t => t.id !== tender.id);

    setCenters(newCenters);
    saveToLocal('erp_centers_v24', newCenters);
    setTenders(updatedTenders);
    saveToLocal('erp_tenders_v24', updatedTenders);

    alert(`تم تحويل المناقصة إلى مشروع. ستجدها الآن في مديول مراكز التكلفة.`);
    setActiveTab('centers');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard stats={stats} centers={centers} />;
      case 'inventory': return <InventoryModule 
        items={inventoryItems} 
        transactions={stockTransactions} 
        warehouses={warehouses}
        invoices={invoices}
        partners={partners}
        onAddItem={(item) => { const n = [...inventoryItems, item]; setInventoryItems(n); saveToLocal('erp_inventory_items_v1', n); }}
        onUpdateItem={(id, data) => { const n = inventoryItems.map(i => i.id === id ? data : i); setInventoryItems(n); saveToLocal('erp_inventory_items_v1', n); }}
        onAddTransaction={handleAddStockTransaction}
      />;
      case 'quotations': return <QuotationModule 
        quotations={quotations}
        centers={centers}
        partners={partners}
        tenders={tenders}
        settings={settings}
        onAdd={handleUpdateQuotation}
        onUpdate={(id, q) => { const n = quotations.map(item => item.id === id ? q : item); setQuotations(n); saveToLocal('erp_quotations_v24', n); }}
        onDelete={(id) => { const n = quotations.filter(q => q.id !== id); setQuotations(n); saveToLocal('erp_quotations_v24', n); }}
      />;
      case 'owners': return <OwnersModule 
        owners={owners} transactions={ownerTxs} totalCompanyProfit={stats.totalRevenue - stats.totalSpent}
        onAddOwner={(o) => { const n = [...owners, o]; setOwners(n); saveToLocal('erp_owners_v24', n); }}
        onUpdateOwner={(id, d) => { const n = owners.map(o => o.id === id ? {...o, ...d} : o); setOwners(n); saveToLocal('erp_owners_v24', n); }}
        onDeleteOwner={(id) => { const n = owners.filter(o => o.id !== id); setOwners(n); saveToLocal('erp_owners_v24', n); }}
        onUpdateAllOwners={(newOwners) => { setOwners(newOwners); saveToLocal('erp_owners_v24', newOwners); }}
        onAddTransaction={(tx) => { const n = [...ownerTxs, tx]; setOwnerTxs(n); saveToLocal('erp_ownertxs_v24', n); }}
      />;
      case 'centers': return <CostCenterModule 
        centers={centers} invoices={invoices} tenders={tenders} settings={settings}
        onAdd={(c) => { const n = [...centers, { ...c, id: Math.random().toString(36).substr(2, 9), spent: 0, revenue: 0, status: 'ON_TRACK', createdAt: new Date().toISOString() }]; setCenters(n); saveToLocal('erp_centers_v24', n); }} 
        onUpdate={(id, d) => { const n = centers.map(c => c.id === id ? {...c, ...d} : c); setCenters(n); saveToLocal('erp_centers_v24', n); }} 
        onDelete={(id) => { const n = centers.filter(c => c.id !== id); setCenters(n); saveToLocal('erp_centers_v24', n); }} 
      />;
      case 'sales': return <EInvoicingModule 
        invoices={invoices} centers={centers} partners={partners} tenders={tenders} settings={settings}
        onAdd={(inv) => { const n = [...invoices, inv]; setInvoices(n); saveToLocal('erp_invoices_v24', n); }}
        onDelete={(id) => { const n = invoices.filter(i => i.id !== id); setInvoices(n); saveToLocal('erp_invoices_v24', n); }}
      />;
      case 'tenders': return <TenderModule 
        tenders={tenders} centers={centers}
        onAdd={(t) => { const n = [...tenders, { ...t, id: Math.random().toString(36).substr(2, 9) }]; setTenders(n); saveToLocal('erp_tenders_v24', n); }}
        onUpdate={(id, d) => { const n = tenders.map(t => t.id === id ? {...t, ...d} : t); setTenders(n); saveToLocal('erp_tenders_v24', n); }}
        onDelete={(id) => { const n = tenders.filter(t => t.id !== id); setTenders(n); saveToLocal('erp_tenders_v24', n); }}
        onAward={handleAwardTender}
      />;
      case 'invoices': return <AccountingModule accounts={accounts} invoices={invoices} centers={centers} onAddInvoice={(inv:any) => { const n = [...invoices, {...inv, id: Math.random().toString(36).substr(2, 9)}]; setInvoices(n); saveToLocal('erp_invoices_v24', n); }} />;
      case 'reports': return <ReportsModule centers={centers} invoices={invoices} />;
      case 'users': return <UserManagementModule users={users} onAddUser={(u) => setUsers([...users, u])} onUpdateUser={(id, d) => setUsers(users.map(u => u.id === id ? {...u, ...d} : u))} onDeleteUser={(id) => setUsers(users.filter(u => u.id !== id))} onSwitchUser={(u) => setCurrentUser(u)} />;
      case 'ai-insight': return <AIInsight centers={centers} transactions={[]} />;
      case 'settings': return <SettingsModule settings={settings} onUpdate={(s) => { setSettings(s); saveToLocal('erp_settings_v1', s); }} fullData={{}} onRestore={() => {}} />;
      default: return <Dashboard stats={stats} centers={centers} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex overflow-hidden" dir="rtl">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} currentUser={currentUser} onLogout={() => {}} />
      <main className="flex-1 mr-64 h-screen overflow-y-auto custom-scrollbar relative">
        <header className="bg-white/70 backdrop-blur-2xl sticky top-0 z-40 border-b border-slate-200/50 px-10 py-4 flex justify-between items-center no-print">
          <h1 className="text-xl font-black text-slate-900 tracking-tighter flex items-center gap-2">
            {settings.companyName} <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-lg text-sm uppercase">ERP</span>
          </h1>
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl text-[10px] font-black border bg-indigo-50 text-indigo-700 border-indigo-100">
            <ShieldCheck size={14} /> {currentUser.name}
          </div>
        </header>
        <div className="p-10 max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
