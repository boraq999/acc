'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Create metal_products table
    await queryInterface.createTable('metal_products', {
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
      metal_type: {
        type: Sequelize.ENUM('silver', 'gold'),
        allowNull: false
      },
      karat: {
        type: Sequelize.TINYINT.UNSIGNED,
        allowNull: false,
        comment: 'Metal purity (9, 10, 14, 18, 21, 22, 24 for gold; 925, 950, 999 for silver)'
      },
      workmanship_fee: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0.00,
        comment: 'Fixed workmanship fee per piece'
      },
      workmanship_percentage: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0.00,
        comment: 'Workmanship fee as percentage of metal value'
      },
      is_weight_based: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        comment: 'Whether pricing is based on weight'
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
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true
      }
    }, {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      comment: 'Store metal-specific product information'
    });

    // Create metal_prices table
    await queryInterface.createTable('metal_prices', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT.UNSIGNED
      },
      metal_type: {
        type: Sequelize.ENUM('silver', 'gold'),
        allowNull: false
      },
      karat: {
        type: Sequelize.TINYINT.UNSIGNED,
        allowNull: false
      },
      price_per_gram: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        comment: 'Price per gram in local currency'
      },
      effective_from: {
        type: Sequelize.DATE,
        allowNull: false,
        comment: 'When this price becomes effective'
      },
      effective_until: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'When this price expires (null for current price)'
      },
      source: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Price source (manual, api, etc.)'
      },
      updated_by: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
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
      comment: 'Store metal prices history'
    });

    // Create metal_items table for serial tracking
    await queryInterface.createTable('metal_items', {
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
      metal_product_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'metal_products',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      serial_number: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
        comment: 'Unique serial number for tracking'
      },
      weight_gram: {
        type: Sequelize.DECIMAL(10, 3),
        allowNull: false,
        comment: 'Weight in grams'
      },
      karat: {
        type: Sequelize.TINYINT.UNSIGNED,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM(
          'in_stock',
          'reserved',
          'sold',
          'returned',
          'damaged',
          'in_transit',
          'under_maintenance'
        ),
        allowNull: false,
        defaultValue: 'in_stock'
      },
      branch_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'branches',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      batch_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        comment: 'Batch ID for grouping items'
      },
      acquired_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        comment: 'When the item was acquired'
      },
      acquired_price: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Price when acquired'
      },
      sold_in_sale_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        comment: 'Sale ID when sold (will be added later)'
      },
      notes: {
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
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true
      }
    }, {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      comment: 'Store individual metal items for serial tracking'
    });

    // Add indexes for better performance
    await queryInterface.addIndex('metal_products', ['product_id']);
    await queryInterface.addIndex('metal_products', ['metal_type']);
    await queryInterface.addIndex('metal_products', ['karat']);
    
    await queryInterface.addIndex('metal_prices', ['metal_type', 'karat']);
    await queryInterface.addIndex('metal_prices', ['effective_from']);
    await queryInterface.addIndex('metal_prices', ['effective_until']);
    
    // Add unique constraint for current prices
    await queryInterface.addIndex('metal_prices', 
      ['metal_type', 'karat'], 
      {
        unique: true,
        where: {
          effective_until: null
        },
        name: 'unique_current_metal_price'
      }
    );
    
    await queryInterface.addIndex('metal_items', ['serial_number']);
    await queryInterface.addIndex('metal_items', ['product_id']);
    await queryInterface.addIndex('metal_items', ['metal_product_id']);
    await queryInterface.addIndex('metal_items', ['status']);
    await queryInterface.addIndex('metal_items', ['branch_id']);
    await queryInterface.addIndex('metal_items', ['batch_id']);
    await queryInterface.addIndex('metal_items', ['sold_in_sale_id']);
  },

  async down(queryInterface, Sequelize) {
    // Drop tables in reverse order due to foreign key constraints
    await queryInterface.dropTable('metal_items');
    await queryInterface.dropTable('metal_prices');
    await queryInterface.dropTable('metal_products');
  }
};