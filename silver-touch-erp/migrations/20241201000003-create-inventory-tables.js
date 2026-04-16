'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Create inventory_balances table
    await queryInterface.createTable('inventory_balances', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      product_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'products',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      branch_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'branches',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      quantity_on_hand: {
        type: Sequelize.DECIMAL(15, 3),
        allowNull: false,
        defaultValue: 0.000,
        comment: 'Current quantity available'
      },
      quantity_reserved: {
        type: Sequelize.DECIMAL(15, 3),
        allowNull: false,
        defaultValue: 0.000,
        comment: 'Quantity reserved for pending sales'
      },
      quantity_available: {
        type: Sequelize.DECIMAL(15, 3),
        allowNull: false,
        defaultValue: 0.000,
        comment: 'Available quantity (on_hand - reserved)'
      },
      average_cost: {
        type: Sequelize.DECIMAL(15, 4),
        allowNull: false,
        defaultValue: 0.0000,
        comment: 'Weighted average cost'
      },
      total_value: {
        type: Sequelize.DECIMAL(20, 2),
        allowNull: false,
        defaultValue: 0.00,
        comment: 'Total inventory value (quantity * average_cost)'
      },
      last_transaction_date: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Date of last inventory transaction'
      },
      version: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
        comment: 'Version for optimistic locking'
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
      comment: 'Store current inventory balances by product and branch'
    });

    // Create inventory_cost_layers table for FIFO costing
    await queryInterface.createTable('inventory_cost_layers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      product_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'products',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      branch_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'branches',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      quantity_remaining: {
        type: Sequelize.DECIMAL(15, 3),
        allowNull: false,
        comment: 'Remaining quantity in this cost layer'
      },
      unit_cost: {
        type: Sequelize.DECIMAL(15, 4),
        allowNull: false,
        comment: 'Unit cost for this layer'
      },
      original_quantity: {
        type: Sequelize.DECIMAL(15, 3),
        allowNull: false,
        comment: 'Original quantity when layer was created'
      },
      transaction_date: {
        type: Sequelize.DATE,
        allowNull: false,
        comment: 'Date when this cost layer was created'
      },
      reference_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
        comment: 'Type of transaction that created this layer (purchase, adjustment, etc.)'
      },
      reference_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        comment: 'ID of the transaction that created this layer'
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
      comment: 'Store inventory cost layers for FIFO costing'
    });

    // Create inventory_transactions table
    await queryInterface.createTable('inventory_transactions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      product_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'products',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      branch_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'branches',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      transaction_type: {
        type: Sequelize.ENUM(
          'purchase',
          'sale',
          'return',
          'adjustment',
          'transfer_in',
          'transfer_out',
          'damage',
          'loss',
          'found',
          'manufacturing',
          'disassembly'
        ),
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(15, 3),
        allowNull: false,
        comment: 'Quantity moved (positive for in, negative for out)'
      },
      unit_cost: {
        type: Sequelize.DECIMAL(15, 4),
        allowNull: false,
        comment: 'Unit cost at time of transaction'
      },
      cost_at_transaction: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
        comment: 'Total cost for this transaction (quantity * unit_cost)'
      },
      reference_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
        comment: 'Type of document that caused this transaction'
      },
      reference_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        comment: 'ID of the document that caused this transaction'
      },
      metal_item_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        references: {
          model: 'metal_items',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
        comment: 'For serialized metal items'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      performed_by: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      transaction_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    }, {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      comment: 'Store all inventory transactions'
    });

    // Add unique constraint for inventory_balances (one record per product per branch)
    await queryInterface.addIndex('inventory_balances', 
      ['product_id', 'branch_id'], 
      {
        unique: true,
        name: 'unique_product_branch_balance'
      }
    );

    // Add indexes for better performance
    await queryInterface.addIndex('inventory_balances', ['product_id']);
    await queryInterface.addIndex('inventory_balances', ['branch_id']);
    await queryInterface.addIndex('inventory_balances', ['quantity_available']);
    await queryInterface.addIndex('inventory_balances', ['last_transaction_date']);
    
    await queryInterface.addIndex('inventory_cost_layers', ['product_id', 'branch_id']);
    await queryInterface.addIndex('inventory_cost_layers', ['transaction_date']);
    await queryInterface.addIndex('inventory_cost_layers', ['reference_type', 'reference_id']);
    await queryInterface.addIndex('inventory_cost_layers', ['quantity_remaining']);
    
    await queryInterface.addIndex('inventory_transactions', ['product_id']);
    await queryInterface.addIndex('inventory_transactions', ['branch_id']);
    await queryInterface.addIndex('inventory_transactions', ['transaction_type']);
    await queryInterface.addIndex('inventory_transactions', ['reference_type', 'reference_id']);
    await queryInterface.addIndex('inventory_transactions', ['metal_item_id']);
    await queryInterface.addIndex('inventory_transactions', ['performed_by']);
    await queryInterface.addIndex('inventory_transactions', ['transaction_date']);
  },

  async down(queryInterface, Sequelize) {
    // Drop tables in reverse order due to foreign key constraints
    await queryInterface.dropTable('inventory_transactions');
    await queryInterface.dropTable('inventory_cost_layers');
    await queryInterface.dropTable('inventory_balances');
  }
};