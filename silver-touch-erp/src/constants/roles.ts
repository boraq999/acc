// User Roles
export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  CASHIER: 'cashier',
  SILVER_SPECIALIST: 'silver_specialist',
  INVENTORY_MANAGER: 'inventory_manager',
  ACCOUNTANT: 'accountant',
  VIEWER: 'viewer',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

// Permissions
export const PERMISSIONS = {
  // User Management
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',
  USER_MANAGE_ROLES: 'user:manage_roles',

  // Branch Management
  BRANCH_CREATE: 'branch:create',
  BRANCH_READ: 'branch:read',
  BRANCH_UPDATE: 'branch:update',
  BRANCH_DELETE: 'branch:delete',

  // Product Management
  PRODUCT_CREATE: 'product:create',
  PRODUCT_READ: 'product:read',
  PRODUCT_UPDATE: 'product:update',
  PRODUCT_DELETE: 'product:delete',
  PRODUCT_MANAGE_CATEGORIES: 'product:manage_categories',

  // Metal Product Management
  METAL_PRODUCT_CREATE: 'metal_product:create',
  METAL_PRODUCT_READ: 'metal_product:read',
  METAL_PRODUCT_UPDATE: 'metal_product:update',
  METAL_PRODUCT_DELETE: 'metal_product:delete',
  METAL_PRICE_UPDATE: 'metal_price:update',
  METAL_ITEM_TRACK: 'metal_item:track',

  // Inventory Management
  INVENTORY_READ: 'inventory:read',
  INVENTORY_UPDATE: 'inventory:update',
  INVENTORY_TRANSFER: 'inventory:transfer',
  INVENTORY_ADJUST: 'inventory:adjust',
  INVENTORY_VIEW_COST: 'inventory:view_cost',

  // Sales Management
  SALE_CREATE: 'sale:create',
  SALE_READ: 'sale:read',
  SALE_UPDATE: 'sale:update',
  SALE_DELETE: 'sale:delete',
  SALE_PROCESS_PAYMENT: 'sale:process_payment',
  SALE_VIEW_PROFIT: 'sale:view_profit',

  // POS Operations
  POS_ACCESS: 'pos:access',
  POS_PROCESS_SALE: 'pos:process_sale',
  POS_HANDLE_PAYMENT: 'pos:handle_payment',
  POS_PRINT_RECEIPT: 'pos:print_receipt',

  // Refund Management
  REFUND_CREATE: 'refund:create',
  REFUND_READ: 'refund:read',
  REFUND_APPROVE: 'refund:approve',
  REFUND_PROCESS: 'refund:process',
  REFUND_FINANCIAL_ONLY: 'refund:financial_only',

  // Accounting
  ACCOUNTING_READ: 'accounting:read',
  ACCOUNTING_MANAGE: 'accounting:manage',
  ACCOUNTING_VIEW_REPORTS: 'accounting:view_reports',
  ACCOUNTING_EXPORT: 'accounting:export',

  // Reports
  REPORT_SALES: 'report:sales',
  REPORT_INVENTORY: 'report:inventory',
  REPORT_PROFIT: 'report:profit',
  REPORT_METAL_TRACKING: 'report:metal_tracking',
  REPORT_EXPORT: 'report:export',
  REPORT_ADVANCED: 'report:advanced',

  // System Administration
  SYSTEM_SETTINGS: 'system:settings',
  SYSTEM_BACKUP: 'system:backup',
  SYSTEM_LOGS: 'system:logs',
  SYSTEM_MAINTENANCE: 'system:maintenance',

  // Audit
  AUDIT_READ: 'audit:read',
  AUDIT_EXPORT: 'audit:export',
} as const;

export type Permission = typeof PERMISSIONS[keyof typeof PERMISSIONS];

// Role-Permission Mapping
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [USER_ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS),
  
  [USER_ROLES.ADMIN]: [
    // User Management (except role management)
    PERMISSIONS.USER_CREATE,
    PERMISSIONS.USER_READ,
    PERMISSIONS.USER_UPDATE,
    PERMISSIONS.USER_DELETE,
    
    // Branch Management
    PERMISSIONS.BRANCH_CREATE,
    PERMISSIONS.BRANCH_READ,
    PERMISSIONS.BRANCH_UPDATE,
    PERMISSIONS.BRANCH_DELETE,
    
    // Product Management
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.PRODUCT_DELETE,
    PERMISSIONS.PRODUCT_MANAGE_CATEGORIES,
    
    // Metal Product Management
    PERMISSIONS.METAL_PRODUCT_CREATE,
    PERMISSIONS.METAL_PRODUCT_READ,
    PERMISSIONS.METAL_PRODUCT_UPDATE,
    PERMISSIONS.METAL_PRODUCT_DELETE,
    PERMISSIONS.METAL_PRICE_UPDATE,
    PERMISSIONS.METAL_ITEM_TRACK,
    
    // Inventory Management
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_UPDATE,
    PERMISSIONS.INVENTORY_TRANSFER,
    PERMISSIONS.INVENTORY_ADJUST,
    PERMISSIONS.INVENTORY_VIEW_COST,
    
    // Sales Management
    PERMISSIONS.SALE_CREATE,
    PERMISSIONS.SALE_READ,
    PERMISSIONS.SALE_UPDATE,
    PERMISSIONS.SALE_DELETE,
    PERMISSIONS.SALE_PROCESS_PAYMENT,
    PERMISSIONS.SALE_VIEW_PROFIT,
    
    // POS Operations
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.POS_PROCESS_SALE,
    PERMISSIONS.POS_HANDLE_PAYMENT,
    PERMISSIONS.POS_PRINT_RECEIPT,
    
    // Refund Management
    PERMISSIONS.REFUND_CREATE,
    PERMISSIONS.REFUND_READ,
    PERMISSIONS.REFUND_APPROVE,
    PERMISSIONS.REFUND_PROCESS,
    PERMISSIONS.REFUND_FINANCIAL_ONLY,
    
    // Accounting
    PERMISSIONS.ACCOUNTING_READ,
    PERMISSIONS.ACCOUNTING_MANAGE,
    PERMISSIONS.ACCOUNTING_VIEW_REPORTS,
    PERMISSIONS.ACCOUNTING_EXPORT,
    
    // Reports
    PERMISSIONS.REPORT_SALES,
    PERMISSIONS.REPORT_INVENTORY,
    PERMISSIONS.REPORT_PROFIT,
    PERMISSIONS.REPORT_METAL_TRACKING,
    PERMISSIONS.REPORT_EXPORT,
    PERMISSIONS.REPORT_ADVANCED,
    
    // System Administration (limited)
    PERMISSIONS.SYSTEM_SETTINGS,
    PERMISSIONS.SYSTEM_BACKUP,
    
    // Audit
    PERMISSIONS.AUDIT_READ,
    PERMISSIONS.AUDIT_EXPORT,
  ],
  
  [USER_ROLES.MANAGER]: [
    // User Management (limited)
    PERMISSIONS.USER_READ,
    PERMISSIONS.USER_UPDATE,
    
    // Branch Management (limited)
    PERMISSIONS.BRANCH_READ,
    PERMISSIONS.BRANCH_UPDATE,
    
    // Product Management
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.PRODUCT_MANAGE_CATEGORIES,
    
    // Metal Product Management
    PERMISSIONS.METAL_PRODUCT_READ,
    PERMISSIONS.METAL_PRODUCT_UPDATE,
    PERMISSIONS.METAL_PRICE_UPDATE,
    PERMISSIONS.METAL_ITEM_TRACK,
    
    // Inventory Management
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_UPDATE,
    PERMISSIONS.INVENTORY_TRANSFER,
    PERMISSIONS.INVENTORY_ADJUST,
    PERMISSIONS.INVENTORY_VIEW_COST,
    
    // Sales Management
    PERMISSIONS.SALE_CREATE,
    PERMISSIONS.SALE_READ,
    PERMISSIONS.SALE_UPDATE,
    PERMISSIONS.SALE_PROCESS_PAYMENT,
    PERMISSIONS.SALE_VIEW_PROFIT,
    
    // POS Operations
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.POS_PROCESS_SALE,
    PERMISSIONS.POS_HANDLE_PAYMENT,
    PERMISSIONS.POS_PRINT_RECEIPT,
    
    // Refund Management
    PERMISSIONS.REFUND_CREATE,
    PERMISSIONS.REFUND_READ,
    PERMISSIONS.REFUND_APPROVE,
    PERMISSIONS.REFUND_PROCESS,
    
    // Accounting
    PERMISSIONS.ACCOUNTING_READ,
    PERMISSIONS.ACCOUNTING_VIEW_REPORTS,
    PERMISSIONS.ACCOUNTING_EXPORT,
    
    // Reports
    PERMISSIONS.REPORT_SALES,
    PERMISSIONS.REPORT_INVENTORY,
    PERMISSIONS.REPORT_PROFIT,
    PERMISSIONS.REPORT_METAL_TRACKING,
    PERMISSIONS.REPORT_EXPORT,
    
    // Audit
    PERMISSIONS.AUDIT_READ,
  ],
  
  [USER_ROLES.CASHIER]: [
    // Product Management (read only)
    PERMISSIONS.PRODUCT_READ,
    
    // Metal Product Management (read only)
    PERMISSIONS.METAL_PRODUCT_READ,
    PERMISSIONS.METAL_ITEM_TRACK,
    
    // Inventory Management (limited)
    PERMISSIONS.INVENTORY_READ,
    
    // Sales Management
    PERMISSIONS.SALE_CREATE,
    PERMISSIONS.SALE_READ,
    PERMISSIONS.SALE_PROCESS_PAYMENT,
    
    // POS Operations
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.POS_PROCESS_SALE,
    PERMISSIONS.POS_HANDLE_PAYMENT,
    PERMISSIONS.POS_PRINT_RECEIPT,
    
    // Refund Management (limited)
    PERMISSIONS.REFUND_CREATE,
    PERMISSIONS.REFUND_READ,
    
    // Reports (limited)
    PERMISSIONS.REPORT_SALES,
  ],
  
  [USER_ROLES.SILVER_SPECIALIST]: [
    // Product Management (metal products)
    PERMISSIONS.PRODUCT_READ,
    
    // Metal Product Management
    PERMISSIONS.METAL_PRODUCT_CREATE,
    PERMISSIONS.METAL_PRODUCT_READ,
    PERMISSIONS.METAL_PRODUCT_UPDATE,
    PERMISSIONS.METAL_PRICE_UPDATE,
    PERMISSIONS.METAL_ITEM_TRACK,
    
    // Inventory Management (metal items)
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_UPDATE,
    
    // Sales Management (metal products)
    PERMISSIONS.SALE_CREATE,
    PERMISSIONS.SALE_READ,
    PERMISSIONS.SALE_PROCESS_PAYMENT,
    
    // POS Operations
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.POS_PROCESS_SALE,
    PERMISSIONS.POS_HANDLE_PAYMENT,
    PERMISSIONS.POS_PRINT_RECEIPT,
    
    // Reports (metal tracking)
    PERMISSIONS.REPORT_METAL_TRACKING,
    PERMISSIONS.REPORT_INVENTORY,
  ],
  
  [USER_ROLES.INVENTORY_MANAGER]: [
    // Product Management
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.PRODUCT_MANAGE_CATEGORIES,
    
    // Metal Product Management
    PERMISSIONS.METAL_PRODUCT_CREATE,
    PERMISSIONS.METAL_PRODUCT_READ,
    PERMISSIONS.METAL_PRODUCT_UPDATE,
    PERMISSIONS.METAL_ITEM_TRACK,
    
    // Inventory Management
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_UPDATE,
    PERMISSIONS.INVENTORY_TRANSFER,
    PERMISSIONS.INVENTORY_ADJUST,
    PERMISSIONS.INVENTORY_VIEW_COST,
    
    // Reports
    PERMISSIONS.REPORT_INVENTORY,
    PERMISSIONS.REPORT_METAL_TRACKING,
    PERMISSIONS.REPORT_EXPORT,
  ],
  
  [USER_ROLES.ACCOUNTANT]: [
    // Sales Management (read only)
    PERMISSIONS.SALE_READ,
    PERMISSIONS.SALE_VIEW_PROFIT,
    
    // Refund Management (read only)
    PERMISSIONS.REFUND_READ,
    
    // Accounting
    PERMISSIONS.ACCOUNTING_READ,
    PERMISSIONS.ACCOUNTING_MANAGE,
    PERMISSIONS.ACCOUNTING_VIEW_REPORTS,
    PERMISSIONS.ACCOUNTING_EXPORT,
    
    // Reports
    PERMISSIONS.REPORT_SALES,
    PERMISSIONS.REPORT_PROFIT,
    PERMISSIONS.REPORT_EXPORT,
    PERMISSIONS.REPORT_ADVANCED,
    
    // Audit
    PERMISSIONS.AUDIT_READ,
    PERMISSIONS.AUDIT_EXPORT,
  ],
  
  [USER_ROLES.VIEWER]: [
    // Product Management (read only)
    PERMISSIONS.PRODUCT_READ,
    
    // Metal Product Management (read only)
    PERMISSIONS.METAL_PRODUCT_READ,
    
    // Inventory Management (read only)
    PERMISSIONS.INVENTORY_READ,
    
    // Sales Management (read only)
    PERMISSIONS.SALE_READ,
    
    // Reports (basic)
    PERMISSIONS.REPORT_SALES,
    PERMISSIONS.REPORT_INVENTORY,
  ],
};

// Helper functions
export const hasPermission = (userRole: UserRole, permission: Permission): boolean => {
  return ROLE_PERMISSIONS[userRole]?.includes(permission) || false;
};

export const hasAnyPermission = (userRole: UserRole, permissions: Permission[]): boolean => {
  return permissions.some(permission => hasPermission(userRole, permission));
};

export const hasAllPermissions = (userRole: UserRole, permissions: Permission[]): boolean => {
  return permissions.every(permission => hasPermission(userRole, permission));
};

export const getRolePermissions = (userRole: UserRole): Permission[] => {
  return ROLE_PERMISSIONS[userRole] || [];
};

export const isValidRole = (role: string): role is UserRole => {
  return Object.values(USER_ROLES).includes(role as UserRole);
};

export const isValidPermission = (permission: string): permission is Permission => {
  return Object.values(PERMISSIONS).includes(permission as Permission);
};