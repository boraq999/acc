'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Create outbox_events table (الأهم للـ Event-Driven Architecture)
    await queryInterface.createTable('outbox_events', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      event_type: {
        type: Sequelize.STRING(100),
        allowNull: false,
        comment: 'Type of event (e.g., sale.created, inventory.updated)'
      },
      payload: {
        type: Sequelize.JSON,
        allowNull: false,
        comment: 'Event payload data'
      },
      idempotency_key: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
        comment: 'Unique key to prevent duplicate processing'
      },
      status: {
        type: Sequelize.ENUM('pending', 'sent', 'failed'),
        allowNull: false,
        defaultValue: 'pending'
      },
      priority: {
        type: Sequelize.ENUM('low', 'normal', 'high', 'critical'),
        allowNull: false,
        defaultValue: 'normal'
      },
      retry_count: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      max_retries: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 3
      },
      next_retry_at: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'When to retry if failed'
      },
      processed_at: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'When the event was successfully processed'
      },
      error_message: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: 'Error message if processing failed'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    }, {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      comment: 'Store events for outbox pattern'
    });

    // Create event_logs table for tracking all events
    await queryInterface.createTable('event_logs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      event_id: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
        comment: 'Unique event identifier'
      },
      event_type: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      category: {
        type: Sequelize.ENUM(
          'user', 'product', 'inventory', 'sales', 
          'refund', 'accounting', 'system', 'report', 
          'notification', 'error'
        ),
        allowNull: false
      },
      payload: {
        type: Sequelize.JSON,
        allowNull: false
      },
      metadata: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Additional metadata (user_id, branch_id, etc.)'
      },
      correlation_id: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'For tracking related events'
      },
      causation_id: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Event that caused this event'
      },
      status: {
        type: Sequelize.ENUM('pending', 'processing', 'completed', 'failed', 'retrying'),
        allowNull: false,
        defaultValue: 'pending'
      },
      processed_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      error_message: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    }, {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      comment: 'Store all event logs for tracking and debugging'
    });

    // Create idempotency_keys table for ensuring exactly-once processing
    await queryInterface.createTable('idempotency_keys', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      key: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
        comment: 'Idempotency key'
      },
      request_hash: {
        type: Sequelize.STRING(64),
        allowNull: false,
        comment: 'Hash of the request for validation'
      },
      response_data: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Cached response data'
      },
      status: {
        type: Sequelize.ENUM('processing', 'completed', 'failed'),
        allowNull: false,
        defaultValue: 'processing'
      },
      expires_at: {
        type: Sequelize.DATE,
        allowNull: false,
        comment: 'When this key expires'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    }, {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      comment: 'Store idempotency keys for exactly-once processing'
    });

    // Add indexes for better performance
    await queryInterface.addIndex('outbox_events', ['status', 'created_at'], {
      name: 'idx_outbox_status_created'
    });
    await queryInterface.addIndex('outbox_events', ['event_type']);
    await queryInterface.addIndex('outbox_events', ['priority']);
    await queryInterface.addIndex('outbox_events', ['next_retry_at']);
    await queryInterface.addIndex('outbox_events', ['processed_at']);
    
    await queryInterface.addIndex('event_logs', ['event_type']);
    await queryInterface.addIndex('event_logs', ['category']);
    await queryInterface.addIndex('event_logs', ['correlation_id']);
    await queryInterface.addIndex('event_logs', ['causation_id']);
    await queryInterface.addIndex('event_logs', ['status']);
    await queryInterface.addIndex('event_logs', ['created_at']);
    
    await queryInterface.addIndex('idempotency_keys', ['expires_at']);
    await queryInterface.addIndex('idempotency_keys', ['status']);
    await queryInterface.addIndex('idempotency_keys', ['created_at']);
  },

  async down(queryInterface, Sequelize) {
    // Drop tables in reverse order
    await queryInterface.dropTable('idempotency_keys');
    await queryInterface.dropTable('event_logs');
    await queryInterface.dropTable('outbox_events');
  }
};