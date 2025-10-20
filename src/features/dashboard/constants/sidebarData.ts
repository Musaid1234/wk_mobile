// Define the types for our sidebar data
export interface SidebarChildItem {
    id: string;
    title: string;
    route: string;
  }
  
  export interface SidebarItemData {
    id: string;
    title: string;
    icon: any;
    route: string;
    hasChildren?: boolean;
    children?: SidebarChildItem[];
  }
  
  export type SidebarData = (SidebarItemData | 'separator')[];
  
  // Import all icons
  const dashboardIcon = require('../../../assets/images/Icons/Sidebar/dashboard.png');
  const itemsIcon = require('../../../assets/images/Icons/Sidebar/item.png');
  const salesIcon = require('../../../assets/images/Icons/Sidebar/sales.png');
  const purchaseIcon = require('../../../assets/images/Icons/Sidebar/Purchase-icon.png');
  const treasuryIcon = require('../../../assets/images/Icons/Sidebar/treasury.png');
  const managersIcon = require('../../../assets/images/Icons/Sidebar/managers.png');
  const companiesIcon = require('../../../assets/images/Icons/Sidebar/companies.png');
  const reportsIcon = require('../../../assets/images/Icons/Sidebar/reports.png');
  const synchronisationIcon = require('../../../assets/images/Icons/Sidebar/synchronisation.png');
  const settingsIcon = require('../../../assets/images/Icons/Sidebar/settings.png');
  const aboutIcon = require('../../../assets/images/Icons/Sidebar/About.png');
  
  export const sidebarData: SidebarData = [
    {
      id: 'Dashboard',
      title: 'sidebar.dashboard',
      icon: dashboardIcon,
      route: ''
    },
    'separator',
    {
      id: 'Items',
      title: 'sidebar.items',
      icon: itemsIcon,
      route: 'Products',
      hasChildren: true,
      children: [
        { id: 'ItemsList', title: 'sidebar.itemsList', route: 'Products' },
        { id: 'WarehouseList', title: 'sidebar.warehouseList', route: '' },
        { id: 'InventoryList', title: 'sidebar.inventoryList', route: '' },
        { id: 'WarehouseTransfer', title: 'sidebar.warehouseTransfer', route: '' }
      ]
    },
    {
      id: 'Sales',
      title: 'sidebar.sales',
      icon: salesIcon,
      route: '',
      hasChildren: true,
      children: [
        { id: 'CustomerList', title: 'sidebar.customerList', route: '' },
        { id: 'SalesList', title: 'sidebar.salesList', route: '' },
        { id: 'Invoices', title: 'sidebar.invoices', route: '' }
      ]
    },
    {
      id: 'Purchase',
      title: 'sidebar.purchase',
      icon: purchaseIcon,
      route: '',
      hasChildren: true,
      children: [
        { id: 'PurchaseList', title: 'sidebar.purchaseList', route: '' }
      ]
    },
    {
      id: 'Treasury',
      title: 'sidebar.treasury',
      icon: treasuryIcon,
      route: '',
      hasChildren: true,
      children: [
        { id: 'TreasuryList', title: 'sidebar.treasuryList', route: '' }
      ]
    },
    'separator',
    {
      id: 'Managers',
      title: 'sidebar.managers',
      icon: managersIcon,
      route: ''
    },
    {
      id: 'Companies',
      title: 'sidebar.companies',
      icon: companiesIcon,
      route: ''
    },
    'separator',
    {
      id: 'Reports',
      title: 'sidebar.reports',
      icon: reportsIcon,
      route: ''
    },
    {
      id: 'Synchronisation',
      title: 'sidebar.synchronisation',
      icon: synchronisationIcon,
      route: ''
    },
    {
      id: 'Settings',
      title: 'sidebar.settings',
      icon: settingsIcon,
      route: ''
    },
    {
      id: 'About',
      title: 'sidebar.about',
      icon: aboutIcon,
      route: ''
    }
  ];