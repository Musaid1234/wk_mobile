// src/features/products/types/product.types.ts

// Product Form Data
export interface ProductFormData {
    type: 'product' | 'service';
    name: string;
    unit_id: string;
    unit_name: string; // For display
    unit_symbol: string; // For display
    selling_price: string;
    bar_code: string;
    purchase_price: string;
    category_id: string;
    category_name: string; // For display
    description: string;
    image_url: any[]; // Will be modified for file upload
    alternative_units: AlternativeUnit[];
    warehouse_items: WarehouseItem[];
  }
  
  export interface AlternativeUnit {
    primary_unit_id: string;
    alternative_unit_id: string;
    alternative_unit_name: string;
    alternative_unit_symbol: string;
    origin_unit_id?: string;
    conversion_rate: string;
    destination_unit_id?: string;
  }
  
  export interface WarehouseItem {
    warehouse_id: string;
    warehouse_name?: string; // For display
    location: string;
    opening_stock: string;
    opening_purchase_price: string;
    selling_price: string;
    minimum_qty: string;
    opening_stock_date: string;
    opening_stock_value: string;
  }
  
  // API Response Types
  export interface Unit {
    id: string;
    name: string;
    symbol: string;
    created_at: string;
    updated_at: string;
    deleted_at: null | string;
  }
  
  export interface UnitsResponse {
    success: boolean;
    message: string;
    data: Unit[];
    pagination: Pagination;
  }
  
  export interface Category {
    id: string;
    company_id: string;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
    deleted_at: null | string;
    items_count: number;
  }
  
  export interface CategoriesResponse {
    success: boolean;
    message: string;
    data: Category[];
    pagination: Pagination;
  }
  
  export interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }
  
  export interface CreateCategoryPayload {
    company_id: string;
    name: string;
    description: string;
  }
  
  export interface Warehouse {
    id: string;
    company_id: string;
    name: string;
    address: string;
    is_default: boolean;
    latitude: string;
    longitude: string;
    created_at: string;
    updated_at: string;
    deleted_at: null | string;
    warehouse_code: string;
    no_of_items: number;
    stock_value_sales: number;
    stock_value_purchase: number;
    low_stock: number;
  }
  
  export interface WarehousesResponse {
    success: boolean;
    message: string;
    data: Warehouse[];
    pagination: Pagination;
  }
  
  export type CreateProductPayload = {
    type: 'product' | 'service';
    name: string;
    unit_id: string;
    selling_price: string;
    purchase_price?: string;
    category_id?: string;
    bar_code?: string;
    description?: string;
    image_url?: string;
    warehouse_items?: WarehouseItem[];
    alternative_units?: AlternativeUnit[];
  } | FormData;
  
  export interface CreateProductResponse {
    success: boolean;
    message: string;
    data: {
      id: string;
      name: string;
      type: 'product' | 'service';
    };
  }