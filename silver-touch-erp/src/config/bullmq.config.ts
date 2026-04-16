import { Queue, Worker, QueueOptions, WorkerOptions } from 'bullmq';
import { redis } from './redis.config';
import appConfig from './app.config';

// Queue configuration
const queueConfig: QueueOptions = {
  connection: redis,
  defaultJobOptions: {
    removeOnComplete: 100,
    removeOnFail: 50,
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  },
};

// Worker configuration
const workerConfig: WorkerOptions = {
  connection: redis,
  concurrency: 5,
  removeOnComplete: 100,
  removeOnFail: 50,
};

// Queue names
export const QUEUE_NAMES = {
  OUTBOX_EVENTS: 'outbox-events',
  EMAIL_NOTIFICATIONS: 'email-notifications',
  REPORT_GENERATION: 'report-generation',
  INVENTORY_UPDATES: 'inventory-updates',
  METAL_PRICE_UPDATES: 'metal-price-updates',
  BACKUP_TASKS: 'backup-tasks',
  CACHE_INVALIDATION: 'cache-invalidation',
} as const;

// Create queues
export const outboxQueue = new Queue(QUEUE_NAMES.OUTBOX_EVENTS, queueConfig);
export const emailQueue = new Queue(QUEUE_NAMES.EMAIL_NOTIFICATIONS, queueConfig);
export const reportQueue = new Queue(QUEUE_NAMES.REPORT_GENERATION, queueConfig);
export const inventoryQueue = new Queue(QUEUE_NAMES.INVENTORY_UPDATES, queueConfig);
export const metalPriceQueue = new Queue(QUEUE_NAMES.METAL_PRICE_UPDATES, queueConfig);
export const backupQueue = new Queue(QUEUE_NAMES.BACKUP_TASKS, queueConfig);
export const cacheQueue = new Queue(QUEUE_NAMES.CACHE_INVALIDATION, queueConfig);

// Job types
export interface OutboxEventJob {
  eventId: string;
  eventType: string;
  payload: any;
  idempotencyKey: string;
}

export interface EmailNotificationJob {
  to: string;
  subject: string;
  template: string;
  data: any;
}

export interface ReportGenerationJob {
  reportType: string;
  parameters: any;
  userId: string;
  format: 'pdf' | 'excel' | 'csv';
}

export interface InventoryUpdateJob {
  productId: string;
  branchId: string;
  transactionType: string;
  quantity: number;
  metadata: any;
}

export interface MetalPriceUpdateJob {
  metalType: 'silver' | 'gold';
  newPrice: number;
  effectiveFrom: Date;
}

export interface BackupTaskJob {
  backupType: 'full' | 'incremental';
  tables?: string[];
}

export interface CacheInvalidationJob {
  pattern: string;
  keys?: string[];
}

// Queue management class
export class QueueManager {
  private static instance: QueueManager;
  private queues: Map<string, Queue> = new Map();
  private workers: Map<string, Worker> = new Map();

  private constructor() {
    this.initializeQueues();
  }

  public static getInstance(): QueueManager {
    if (!QueueManager.instance) {
      QueueManager.instance = new QueueManager();
    }
    return QueueManager.instance;
  }

  private initializeQueues(): void {
    // Store all queues
    this.queues.set(QUEUE_NAMES.OUTBOX_EVENTS, outboxQueue);
    this.queues.set(QUEUE_NAMES.EMAIL_NOTIFICATIONS, emailQueue);
    this.queues.set(QUEUE_NAMES.REPORT_GENERATION, reportQueue);
    this.queues.set(QUEUE_NAMES.INVENTORY_UPDATES, inventoryQueue);
    this.queues.set(QUEUE_NAMES.METAL_PRICE_UPDATES, metalPriceQueue);
    this.queues.set(QUEUE_NAMES.BACKUP_TASKS, backupQueue);
    this.queues.set(QUEUE_NAMES.CACHE_INVALIDATION, cacheQueue);

    // Set up queue event listeners
    this.setupQueueEventListeners();
  }

  private setupQueueEventListeners(): void {
    this.queues.forEach((queue, name) => {
      queue.on('completed', (job) => {
        console.log(`✅ Job completed in queue ${name}:`, job.id);
      });

      queue.on('failed', (job, err) => {
        console.error(`❌ Job failed in queue ${name}:`, job?.id, err.message);
      });

      queue.on('stalled', (jobId) => {
        console.warn(`⚠️ Job stalled in queue ${name}:`, jobId);
      });

      queue.on('waiting', (jobId) => {
        if (appConfig.debug.redis) {
          console.log(`⏳ Job waiting in queue ${name}:`, jobId);
        }
      });
    });
  }

  // Add job to queue
  async addJob<T>(queueName: string, jobName: string, data: T, options?: any): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    try {
      await queue.add(jobName, data, options);
      console.log(`📤 Job added to queue ${queueName}:`, jobName);
    } catch (error) {
      console.error(`❌ Error adding job to queue ${queueName}:`, error);
      throw error;
    }
  }

  // Add delayed job
  async addDelayedJob<T>(
    queueName: string,
    jobName: string,
    data: T,
    delay: number,
    options?: any
  ): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    try {
      await queue.add(jobName, data, { ...options, delay });
      console.log(`⏰ Delayed job added to queue ${queueName}:`, jobName, `(delay: ${delay}ms)`);
    } catch (error) {
      console.error(`❌ Error adding delayed job to queue ${queueName}:`, error);
      throw error;
    }
  }

  // Add recurring job
  async addRecurringJob<T>(
    queueName: string,
    jobName: string,
    data: T,
    cronExpression: string,
    options?: any
  ): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    try {
      await queue.add(jobName, data, {
        ...options,
        repeat: { cron: cronExpression },
      });
      console.log(`🔄 Recurring job added to queue ${queueName}:`, jobName, `(cron: ${cronExpression})`);
    } catch (error) {
      console.error(`❌ Error adding recurring job to queue ${queueName}:`, error);
      throw error;
    }
  }

  // Register worker
  registerWorker(queueName: string, processor: any): void {
    if (this.workers.has(queueName)) {
      console.warn(`⚠️ Worker for queue ${queueName} already exists`);
      return;
    }

    const worker = new Worker(queueName, processor, workerConfig);
    this.workers.set(queueName, worker);

    worker.on('completed', (job) => {
      console.log(`✅ Worker completed job in queue ${queueName}:`, job.id);
    });

    worker.on('failed', (job, err) => {
      console.error(`❌ Worker failed job in queue ${queueName}:`, job?.id, err.message);
    });

    worker.on('error', (err) => {
      console.error(`❌ Worker error in queue ${queueName}:`, err);
    });

    console.log(`👷 Worker registered for queue: ${queueName}`);
  }

  // Get queue statistics
  async getQueueStats(queueName: string): Promise<any> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    return {
      waiting: await queue.getWaiting(),
      active: await queue.getActive(),
      completed: await queue.getCompleted(),
      failed: await queue.getFailed(),
      delayed: await queue.getDelayed(),
    };
  }

  // Clean queue
  async cleanQueue(queueName: string, grace: number = 0, status: string = 'completed'): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    await queue.clean(grace, status as any);
    console.log(`🧹 Queue ${queueName} cleaned (${status} jobs older than ${grace}ms)`);
  }

  // Pause queue
  async pauseQueue(queueName: string): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    await queue.pause();
    console.log(`⏸️ Queue ${queueName} paused`);
  }

  // Resume queue
  async resumeQueue(queueName: string): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    await queue.resume();
    console.log(`▶️ Queue ${queueName} resumed`);
  }

  // Close all queues and workers
  async closeAll(): Promise<void> {
    console.log('🔄 Closing all queues and workers...');

    // Close workers first
    for (const [name, worker] of this.workers) {
      try {
        await worker.close();
        console.log(`✅ Worker ${name} closed`);
      } catch (error) {
        console.error(`❌ Error closing worker ${name}:`, error);
      }
    }

    // Close queues
    for (const [name, queue] of this.queues) {
      try {
        await queue.close();
        console.log(`✅ Queue ${name} closed`);
      } catch (error) {
        console.error(`❌ Error closing queue ${name}:`, error);
      }
    }

    console.log('✅ All queues and workers closed');
  }
}

// Export singleton instance
export const queueManager = QueueManager.getInstance();