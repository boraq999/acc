// Event Types for the Event-Driven Architecture
export const EVENT_TYPES = {
  // User Events
  USER_CREATED: 'user.created',
  USER_UPDATED: 'user.updated',
  USER_DELETED: 'user.deleted',
  USER_LOGIN: 'user.login',
  USER_LOGOUT: 'user.logout',
  USER_PASSWORD_CHANGED: 'user.password_changed',

  // Product Events
  PRODUCT_CREATED: 'product.created',
  PRODUCT_UPDATED: 'product.updated',
  PRODUCT_DELETED: 'product.deleted',
  CATEGORY_CREATED: 'category.created',
  CATEGORY_UPDATED: 'category.updated',
  CATEGORY_DELETED: 'category.deleted',

  // Metal Product Events
  METAL_PRODUCT_CREATED: 'metal_product.created',
  METAL_PRODUCT_UPDATED: 'metal_product.updated',
  METAL_PRODUCT_DELETED: 'metal_product.deleted',
  METAL_PRICE_UPDATED: 'metal_price.updated',
  METAL_ITEM_CREATED: 'metal_item.created',
  METAL_ITEM_STATUS_CHANGED: 'metal_item.status_changed',
  METAL_ITEM_SOLD: 'metal_item.sold',
  METAL_ITEM_RETURNED: 'metal_item.returned',

  // Inventory Events
  INVENTORY_UPDATED: 'inventory.updated',
  INVENTORY_LOW_STOCK: 'inventory.low_stock',
  INVENTORY_OUT_OF_STOCK: 'inventory.out_of_stock',
  INVENTORY_TRANSFERRED: 'inventory.transferred',
  INVENTORY_ADJUSTED: 'inventory.adjusted',
  INVENTORY_COST_UPDATED: 'inventory.cost_updated',

  // Sales Events
  SALE_CREATED: 'sale.created',
  SALE_UPDATED: 'sale.updated',
  SALE_CANCELLED: 'sale.cancelled',
  SALE_COMPLETED: 'sale.completed',
  PAYMENT_RECEIVED: 'payment.received',
  PAYMENT_REFUNDED: 'payment.refunded',

  // Refund Events
  REFUND_REQUESTED: 'refund.requested',
  REFUND_APPROVED: 'refund.approved',
  REFUND_REJECTED: 'refund.rejected',
  REFUND_PROCESSED: 'refund.processed',
  REFUND_COMPLETED: 'refund.completed',

  // Accounting Events
  JOURNAL_ENTRY_CREATED: 'journal_entry.created',
  ACCOUNT_BALANCE_UPDATED: 'account_balance.updated',
  FINANCIAL_PERIOD_CLOSED: 'financial_period.closed',

  // System Events
  SYSTEM_BACKUP_STARTED: 'system.backup_started',
  SYSTEM_BACKUP_COMPLETED: 'system.backup_completed',
  SYSTEM_BACKUP_FAILED: 'system.backup_failed',
  SYSTEM_MAINTENANCE_STARTED: 'system.maintenance_started',
  SYSTEM_MAINTENANCE_COMPLETED: 'system.maintenance_completed',

  // Report Events
  REPORT_GENERATED: 'report.generated',
  REPORT_EXPORTED: 'report.exported',
  DAILY_SUMMARY_GENERATED: 'daily_summary.generated',
  MONTHLY_SUMMARY_GENERATED: 'monthly_summary.generated',

  // Cache Events
  CACHE_INVALIDATED: 'cache.invalidated',
  CACHE_WARMED: 'cache.warmed',

  // Notification Events
  EMAIL_SENT: 'email.sent',
  EMAIL_FAILED: 'email.failed',
  NOTIFICATION_SENT: 'notification.sent',

  // Error Events
  ERROR_OCCURRED: 'error.occurred',
  CRITICAL_ERROR: 'error.critical',
  SECURITY_VIOLATION: 'security.violation',
} as const;

export type EventType = typeof EVENT_TYPES[keyof typeof EVENT_TYPES];

// Event Priority Levels
export const EVENT_PRIORITY = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
  CRITICAL: 'critical',
} as const;

export type EventPriority = typeof EVENT_PRIORITY[keyof typeof EVENT_PRIORITY];

// Event Categories
export const EVENT_CATEGORIES = {
  USER: 'user',
  PRODUCT: 'product',
  INVENTORY: 'inventory',
  SALES: 'sales',
  REFUND: 'refund',
  ACCOUNTING: 'accounting',
  SYSTEM: 'system',
  REPORT: 'report',
  NOTIFICATION: 'notification',
  ERROR: 'error',
} as const;

export type EventCategory = typeof EVENT_CATEGORIES[keyof typeof EVENT_CATEGORIES];

// Event Status
export const EVENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  RETRYING: 'retrying',
} as const;

export type EventStatus = typeof EVENT_STATUS[keyof typeof EVENT_STATUS];

// Base Event Interface
export interface BaseEvent {
  id: string;
  type: EventType;
  category: EventCategory;
  priority: EventPriority;
  payload: any;
  metadata: {
    userId?: string;
    branchId?: string;
    timestamp: Date;
    source: string;
    version: string;
    correlationId?: string;
    causationId?: string;
  };
  idempotencyKey: string;
  status: EventStatus;
  createdAt: Date;
  processedAt?: Date;
  error?: string;
}

// Specific Event Interfaces
export interface UserEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.USER;
  payload: {
    userId: string;
    userData?: any;
    changes?: any;
  };
}

export interface ProductEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.PRODUCT;
  payload: {
    productId: string;
    productData?: any;
    changes?: any;
  };
}

export interface InventoryEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.INVENTORY;
  payload: {
    productId: string;
    branchId: string;
    quantity: number;
    previousQuantity?: number;
    transactionType: string;
    metadata?: any;
  };
}

export interface SalesEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.SALES;
  payload: {
    saleId: string;
    customerId?: string;
    branchId: string;
    totalAmount: number;
    items: any[];
    paymentMethod?: string;
    metadata?: any;
  };
}

export interface RefundEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.REFUND;
  payload: {
    refundId: string;
    originalSaleId: string;
    amount: number;
    reason?: string;
    isFinancialOnly: boolean;
    items?: any[];
    metadata?: any;
  };
}

export interface MetalPriceEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.PRODUCT;
  payload: {
    metalType: 'silver' | 'gold';
    previousPrice: number;
    newPrice: number;
    effectiveFrom: Date;
    priceSource?: string;
  };
}

export interface SystemEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.SYSTEM;
  payload: {
    operation: string;
    status: 'started' | 'completed' | 'failed';
    details?: any;
    error?: string;
  };
}

export interface NotificationEvent extends BaseEvent {
  category: typeof EVENT_CATEGORIES.NOTIFICATION;
  payload: {
    recipient: string;
    subject: string;
    message: string;
    channel: 'email' | 'sms' | 'push' | 'in_app';
    template?: string;
    data?: any;
  };
}

// Event Priority Mapping
export const EVENT_PRIORITY_MAPPING: Record<EventType, EventPriority> = {
  // Critical Events
  [EVENT_TYPES.CRITICAL_ERROR]: EVENT_PRIORITY.CRITICAL,
  [EVENT_TYPES.SECURITY_VIOLATION]: EVENT_PRIORITY.CRITICAL,
  [EVENT_TYPES.INVENTORY_OUT_OF_STOCK]: EVENT_PRIORITY.CRITICAL,
  [EVENT_TYPES.SYSTEM_BACKUP_FAILED]: EVENT_PRIORITY.CRITICAL,

  // High Priority Events
  [EVENT_TYPES.METAL_PRICE_UPDATED]: EVENT_PRIORITY.HIGH,
  [EVENT_TYPES.INVENTORY_LOW_STOCK]: EVENT_PRIORITY.HIGH,
  [EVENT_TYPES.REFUND_REQUESTED]: EVENT_PRIORITY.HIGH,
  [EVENT_TYPES.PAYMENT_REFUNDED]: EVENT_PRIORITY.HIGH,
  [EVENT_TYPES.ERROR_OCCURRED]: EVENT_PRIORITY.HIGH,

  // Normal Priority Events (most events)
  [EVENT_TYPES.SALE_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SALE_COMPLETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.INVENTORY_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.PRODUCT_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.PRODUCT_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_ITEM_SOLD]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.PAYMENT_RECEIVED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.REFUND_PROCESSED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.USER_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.USER_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.JOURNAL_ENTRY_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.ACCOUNT_BALANCE_UPDATED]: EVENT_PRIORITY.NORMAL,

  // Low Priority Events
  [EVENT_TYPES.USER_LOGIN]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.USER_LOGOUT]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.REPORT_GENERATED]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.REPORT_EXPORTED]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.DAILY_SUMMARY_GENERATED]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.MONTHLY_SUMMARY_GENERATED]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.CACHE_INVALIDATED]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.CACHE_WARMED]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.EMAIL_SENT]: EVENT_PRIORITY.LOW,
  [EVENT_TYPES.NOTIFICATION_SENT]: EVENT_PRIORITY.LOW,

  // Default mappings for remaining events
  [EVENT_TYPES.PRODUCT_DELETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.CATEGORY_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.CATEGORY_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.CATEGORY_DELETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_PRODUCT_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_PRODUCT_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_PRODUCT_DELETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_ITEM_CREATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_ITEM_STATUS_CHANGED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.METAL_ITEM_RETURNED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.INVENTORY_TRANSFERRED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.INVENTORY_ADJUSTED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.INVENTORY_COST_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SALE_UPDATED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SALE_CANCELLED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.REFUND_APPROVED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.REFUND_REJECTED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.REFUND_COMPLETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.FINANCIAL_PERIOD_CLOSED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SYSTEM_BACKUP_STARTED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SYSTEM_BACKUP_COMPLETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SYSTEM_MAINTENANCE_STARTED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.SYSTEM_MAINTENANCE_COMPLETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.EMAIL_FAILED]: EVENT_PRIORITY.HIGH,
  [EVENT_TYPES.USER_DELETED]: EVENT_PRIORITY.NORMAL,
  [EVENT_TYPES.USER_PASSWORD_CHANGED]: EVENT_PRIORITY.NORMAL,
};

// Helper functions
export const getEventPriority = (eventType: EventType): EventPriority => {
  return EVENT_PRIORITY_MAPPING[eventType] || EVENT_PRIORITY.NORMAL;
};

export const getEventCategory = (eventType: EventType): EventCategory => {
  const [category] = eventType.split('.');
  return category as EventCategory;
};

export const isValidEventType = (eventType: string): eventType is EventType => {
  return Object.values(EVENT_TYPES).includes(eventType as EventType);
};

export const isValidEventPriority = (priority: string): priority is EventPriority => {
  return Object.values(EVENT_PRIORITY).includes(priority as EventPriority);
};

export const isValidEventCategory = (category: string): category is EventCategory => {
  return Object.values(EVENT_CATEGORIES).includes(category as EventCategory);
};

export const isValidEventStatus = (status: string): status is EventStatus => {
  return Object.values(EVENT_STATUS).includes(status as EventStatus);
};