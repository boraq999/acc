// Product Status
export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  DISCONTINUED: 'discontinued',
  OUT_OF_STOCK: 'out_of_stock',
} as const;

export type ProductStatus = typeof PRODUCT_STATUS[keyof typeof PRODUCT_STATUS];

// Metal Types
export const METAL_TYPES = {
  SILVER: 'silver',
  GOLD: 'gold',
} as const;

export type MetalType = typeof METAL_TYPES[keyof typeof METAL_TYPES];

// Metal Item Status
export const METAL_ITEM_STATUS = {
  IN_STOCK: 'in_stock',
  RESERVED: 'reserved',
  SOLD: 'sold',
  RETURNED: 'returned',
  DAMAGED: 'damaged',
  IN_TRANSIT: 'in_transit',
  UNDER_MAINTENANCE: 'under_maintenance',
} as const;

export type MetalItemStatus = typeof METAL_ITEM_STATUS[keyof typeof METAL_ITEM_STATUS];

// Inventory Transaction Types
export const INVENTORY_TRANSACTION_TYPES = {
  PURCHASE: 'purchase',
  SALE: 'sale',
  RETURN: 'return',
  ADJUSTMENT: 'adjustment',
  TRANSFER_IN: 'transfer_in',
  TRANSFER_OUT: 'transfer_out',
  DAMAGE: 'damage',
  LOSS: 'loss',
  FOUND: 'found',
  MANUFACTURING: 'manufacturing',
  DISASSEMBLY: 'disassembly',
} as const;

export type InventoryTransactionType = typeof INVENTORY_TRANSACTION_TYPES[keyof typeof INVENTORY_TRANSACTION_TYPES];

// Sale Status
export const SALE_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  PARTIALLY_REFUNDED: 'partially_refunded',
} as const;

export type SaleStatus = typeof SALE_STATUS[keyof typeof SALE_STATUS];

// Payment Methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  BANK_TRANSFER: 'bank_transfer',
  INSTALLMENT: 'installment',
  MIXED: 'mixed',
} as const;

export type PaymentMethod = typeof PAYMENT_METHODS[keyof typeof PAYMENT_METHODS];

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  PARTIALLY_REFUNDED: 'partially_refunded',
} as const;

export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];

// Refund Status
export const REFUND_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  PROCESSED: 'processed',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export type RefundStatus = typeof REFUND_STATUS[keyof typeof REFUND_STATUS];

// Refund Types
export const REFUND_TYPES = {
  FULL: 'full',
  PARTIAL: 'partial',
  FINANCIAL_ONLY: 'financial_only',
  INVENTORY_ONLY: 'inventory_only',
} as const;

export type RefundType = typeof REFUND_TYPES[keyof typeof REFUND_TYPES];

// Branch Status
export const BRANCH_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  MAINTENANCE: 'maintenance',
  CLOSED: 'closed',
} as const;

export type BranchStatus = typeof BRANCH_STATUS[keyof typeof BRANCH_STATUS];

// User Status
export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
  PENDING: 'pending',
} as const;

export type UserStatus = typeof USER_STATUS[keyof typeof USER_STATUS];

// Audit Action Types
export const AUDIT_ACTIONS = {
  CREATE: 'create',
  READ: 'read',
  UPDATE: 'update',
  DELETE: 'delete',
  LOGIN: 'login',
  LOGOUT: 'logout',
  EXPORT: 'export',
  IMPORT: 'import',
  BACKUP: 'backup',
  RESTORE: 'restore',
} as const;

export type AuditAction = typeof AUDIT_ACTIONS[keyof typeof AUDIT_ACTIONS];

// Report Types
export const REPORT_TYPES = {
  DAILY_SALES: 'daily_sales',
  MONTHLY_SALES: 'monthly_sales',
  INVENTORY_SUMMARY: 'inventory_summary',
  PROFIT_LOSS: 'profit_loss',
  METAL_TRACKING: 'metal_tracking',
  CUSTOMER_ANALYSIS: 'customer_analysis',
  PRODUCT_PERFORMANCE: 'product_performance',
  BRANCH_COMPARISON: 'branch_comparison',
  REFUND_ANALYSIS: 'refund_analysis',
  AUDIT_TRAIL: 'audit_trail',
} as const;

export type ReportType = typeof REPORT_TYPES[keyof typeof REPORT_TYPES];

// Report Formats
export const REPORT_FORMATS = {
  PDF: 'pdf',
  EXCEL: 'excel',
  CSV: 'csv',
  JSON: 'json',
} as const;

export type ReportFormat = typeof REPORT_FORMATS[keyof typeof REPORT_FORMATS];

// Currencies
export const CURRENCIES = {
  SAR: 'SAR', // Saudi Riyal
  USD: 'USD', // US Dollar
  EUR: 'EUR', // Euro
  AED: 'AED', // UAE Dirham
} as const;

export type Currency = typeof CURRENCIES[keyof typeof CURRENCIES];

// Languages
export const LANGUAGES = {
  AR: 'ar', // Arabic
  EN: 'en', // English
} as const;

export type Language = typeof LANGUAGES[keyof typeof LANGUAGES];

// Timezones
export const TIMEZONES = {
  RIYADH: 'Asia/Riyadh',
  DUBAI: 'Asia/Dubai',
  UTC: 'UTC',
} as const;

export type Timezone = typeof TIMEZONES[keyof typeof TIMEZONES];

// Notification Types
export const NOTIFICATION_TYPES = {
  LOW_STOCK: 'low_stock',
  OUT_OF_STOCK: 'out_of_stock',
  PRICE_CHANGE: 'price_change',
  SALE_COMPLETED: 'sale_completed',
  REFUND_REQUESTED: 'refund_requested',
  REFUND_APPROVED: 'refund_approved',
  DAILY_SUMMARY: 'daily_summary',
  SYSTEM_ALERT: 'system_alert',
  BACKUP_COMPLETED: 'backup_completed',
  BACKUP_FAILED: 'backup_failed',
} as const;

export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES];

// Notification Channels
export const NOTIFICATION_CHANNELS = {
  EMAIL: 'email',
  SMS: 'sms',
  PUSH: 'push',
  IN_APP: 'in_app',
} as const;

export type NotificationChannel = typeof NOTIFICATION_CHANNELS[keyof typeof NOTIFICATION_CHANNELS];

// Log Levels
export const LOG_LEVELS = {
  ERROR: 'error',
  WARN: 'warn',
  INFO: 'info',
  DEBUG: 'debug',
  VERBOSE: 'verbose',
} as const;

export type LogLevel = typeof LOG_LEVELS[keyof typeof LOG_LEVELS];

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// Error Codes
export const ERROR_CODES = {
  // Authentication & Authorization
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  INSUFFICIENT_PERMISSIONS: 'INSUFFICIENT_PERMISSIONS',
  ACCOUNT_SUSPENDED: 'ACCOUNT_SUSPENDED',

  // Validation
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  REQUIRED_FIELD_MISSING: 'REQUIRED_FIELD_MISSING',
  INVALID_FORMAT: 'INVALID_FORMAT',
  DUPLICATE_ENTRY: 'DUPLICATE_ENTRY',

  // Business Logic
  INSUFFICIENT_STOCK: 'INSUFFICIENT_STOCK',
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  SALE_ALREADY_COMPLETED: 'SALE_ALREADY_COMPLETED',
  REFUND_NOT_ALLOWED: 'REFUND_NOT_ALLOWED',
  METAL_ITEM_NOT_AVAILABLE: 'METAL_ITEM_NOT_AVAILABLE',
  PRICE_CHANGED: 'PRICE_CHANGED',

  // System
  DATABASE_ERROR: 'DATABASE_ERROR',
  CACHE_ERROR: 'CACHE_ERROR',
  QUEUE_ERROR: 'QUEUE_ERROR',
  EXTERNAL_SERVICE_ERROR: 'EXTERNAL_SERVICE_ERROR',
  FILE_UPLOAD_ERROR: 'FILE_UPLOAD_ERROR',

  // Concurrency
  OPTIMISTIC_LOCK_ERROR: 'OPTIMISTIC_LOCK_ERROR',
  DEADLOCK_ERROR: 'DEADLOCK_ERROR',
  RESOURCE_LOCKED: 'RESOURCE_LOCKED',
} as const;

export type ErrorCode = typeof ERROR_CODES[keyof typeof ERROR_CODES];

// Default Values
export const DEFAULTS = {
  PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  CACHE_TTL: 3600, // 1 hour in seconds
  SESSION_TIMEOUT: 86400, // 24 hours in seconds
  PASSWORD_MIN_LENGTH: 8,
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 900, // 15 minutes in seconds
  LOW_STOCK_THRESHOLD: 10,
  METAL_PRICE_PRECISION: 2,
  CURRENCY_PRECISION: 2,
  WEIGHT_PRECISION: 3,
} as const;

// Validation Patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^(\+966|0)?[5-9]\d{8}$/,
  SERIAL_NUMBER: /^[A-Z0-9]{6,20}$/,
  BARCODE: /^[0-9]{8,13}$/,
  KARAT: /^(9|10|14|18|21|22|24)$/,
} as const;

// Helper Functions
export const isValidStatus = <T extends Record<string, string>>(
  statusObject: T,
  status: string
): status is T[keyof T] => {
  return Object.values(statusObject).includes(status as T[keyof T]);
};

export const getStatusOptions = <T extends Record<string, string>>(
  statusObject: T
): Array<{ value: T[keyof T]; label: string }> => {
  return Object.entries(statusObject).map(([key, value]) => ({
    value: value as T[keyof T],
    label: key.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase()),
  }));
};

export const isValidCurrency = (currency: string): currency is Currency => {
  return Object.values(CURRENCIES).includes(currency as Currency);
};

export const isValidLanguage = (language: string): language is Language => {
  return Object.values(LANGUAGES).includes(language as Language);
};

export const isValidTimezone = (timezone: string): timezone is Timezone => {
  return Object.values(TIMEZONES).includes(timezone as Timezone);
};