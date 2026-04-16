'use strict';

const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Insert default branch
    await queryInterface.bulkInsert('branches', [
      {
        id: 1,
        name: 'Main Branch',
        name_ar: 'الفرع الرئيسي',
        code: 'MAIN',
        address: 'Main Street, City Center',
        phone: '+966501234567',
        email: 'main@silvertouch.com',
        manager_name: 'Branch Manager',
        status: 'active',
        settings: JSON.stringify({
          timezone: 'Asia/Riyadh',
          currency: 'SAR',
          language: 'ar'
        }),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert default super admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    await queryInterface.bulkInsert('users', [
      {
        id: 1,
        username: 'admin',
        email: 'admin@silvertouch.com',
        password_hash: hashedPassword,
        first_name: 'System',
        last_name: 'Administrator',
        first_name_ar: 'مدير',
        last_name_ar: 'النظام',
        phone: '+966501234567',
        role: 'super_admin',
        branch_id: 1,
        status: 'active',
        preferences: JSON.stringify({
          language: 'ar',
          timezone: 'Asia/Riyadh',
          currency: 'SAR'
        }),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert default categories
    await queryInterface.bulkInsert('categories', [
      {
        id: 1,
        name: 'Silver Jewelry',
        name_ar: 'مجوهرات فضية',
        description: 'Silver jewelry and accessories',
        parent_id: null,
        sort_order: 1,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        name: 'Gold Jewelry',
        name_ar: 'مجوهرات ذهبية',
        description: 'Gold jewelry and accessories',
        parent_id: null,
        sort_order: 2,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        name: 'Rings',
        name_ar: 'خواتم',
        description: 'Silver rings',
        parent_id: 1,
        sort_order: 1,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        name: 'Necklaces',
        name_ar: 'قلائد',
        description: 'Silver necklaces',
        parent_id: 1,
        sort_order: 2,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        name: 'Bracelets',
        name_ar: 'أساور',
        description: 'Silver bracelets',
        parent_id: 1,
        sort_order: 3,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 6,
        name: 'Earrings',
        name_ar: 'أقراط',
        description: 'Silver earrings',
        parent_id: 1,
        sort_order: 4,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert sample products
    await queryInterface.bulkInsert('products', [
      {
        id: 1,
        name: 'Silver Ring Classic',
        name_ar: 'خاتم فضة كلاسيكي',
        description: 'Classic silver ring 925',
        sku: 'SR-CLASSIC-001',
        barcode: '1234567890123',
        category_id: 3,
        unit_price: 150.00,
        cost_price: 100.00,
        unit_of_measure: 'piece',
        min_stock_level: 5,
        max_stock_level: 50,
        status: 'active',
        is_trackable: true,
        is_serialized: true,
        tax_rate: 15.00,
        attributes: JSON.stringify({
          material: 'silver',
          purity: '925',
          weight_range: '5-15g'
        }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        name: 'Silver Necklace Chain',
        name_ar: 'سلسلة فضة',
        description: 'Silver chain necklace 925',
        sku: 'SN-CHAIN-001',
        barcode: '1234567890124',
        category_id: 4,
        unit_price: 300.00,
        cost_price: 200.00,
        unit_of_measure: 'piece',
        min_stock_level: 3,
        max_stock_level: 30,
        status: 'active',
        is_trackable: true,
        is_serialized: true,
        tax_rate: 15.00,
        attributes: JSON.stringify({
          material: 'silver',
          purity: '925',
          length: '45cm'
        }),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert metal products
    await queryInterface.bulkInsert('metal_products', [
      {
        id: 1,
        product_id: 1,
        metal_type: 'silver',
        karat: 925,
        workmanship_fee: 50.00,
        workmanship_percentage: 0.00,
        is_weight_based: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        product_id: 2,
        metal_type: 'silver',
        karat: 925,
        workmanship_fee: 100.00,
        workmanship_percentage: 0.00,
        is_weight_based: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert current metal prices
    await queryInterface.bulkInsert('metal_prices', [
      {
        id: 1,
        metal_type: 'silver',
        karat: 925,
        price_per_gram: 3.50,
        effective_from: new Date(),
        effective_until: null,
        source: 'manual',
        updated_by: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        metal_type: 'gold',
        karat: 18,
        price_per_gram: 220.00,
        effective_from: new Date(),
        effective_until: null,
        source: 'manual',
        updated_by: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        metal_type: 'gold',
        karat: 21,
        price_per_gram: 250.00,
        effective_from: new Date(),
        effective_until: null,
        source: 'manual',
        updated_by: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        metal_type: 'gold',
        karat: 24,
        price_per_gram: 280.00,
        effective_from: new Date(),
        effective_until: null,
        source: 'manual',
        updated_by: 1,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert sample metal items
    await queryInterface.bulkInsert('metal_items', [
      {
        id: 1,
        product_id: 1,
        metal_product_id: 1,
        serial_number: 'SR001001',
        weight_gram: 8.500,
        karat: 925,
        status: 'in_stock',
        branch_id: 1,
        batch_id: 1,
        acquired_date: new Date(),
        acquired_price: 85.00,
        notes: 'Initial inventory',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        product_id: 1,
        metal_product_id: 1,
        serial_number: 'SR001002',
        weight_gram: 10.200,
        karat: 925,
        status: 'in_stock',
        branch_id: 1,
        batch_id: 1,
        acquired_date: new Date(),
        acquired_price: 102.00,
        notes: 'Initial inventory',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        product_id: 2,
        metal_product_id: 2,
        serial_number: 'SN001001',
        weight_gram: 25.750,
        karat: 925,
        status: 'in_stock',
        branch_id: 1,
        batch_id: 1,
        acquired_date: new Date(),
        acquired_price: 257.50,
        notes: 'Initial inventory',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert initial inventory balances
    await queryInterface.bulkInsert('inventory_balances', [
      {
        id: 1,
        product_id: 1,
        branch_id: 1,
        quantity_on_hand: 2.000,
        quantity_reserved: 0.000,
        quantity_available: 2.000,
        average_cost: 93.50,
        total_value: 187.00,
        last_transaction_date: new Date(),
        version: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        product_id: 2,
        branch_id: 1,
        quantity_on_hand: 1.000,
        quantity_reserved: 0.000,
        quantity_available: 1.000,
        average_cost: 257.50,
        total_value: 257.50,
        last_transaction_date: new Date(),
        version: 1,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert initial cost layers
    await queryInterface.bulkInsert('inventory_cost_layers', [
      {
        id: 1,
        product_id: 1,
        branch_id: 1,
        quantity_remaining: 2.000,
        unit_cost: 93.50,
        original_quantity: 2.000,
        transaction_date: new Date(),
        reference_type: 'initial_inventory',
        reference_id: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        product_id: 2,
        branch_id: 1,
        quantity_remaining: 1.000,
        unit_cost: 257.50,
        original_quantity: 1.000,
        transaction_date: new Date(),
        reference_type: 'initial_inventory',
        reference_id: null,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // Insert initial inventory transactions
    await queryInterface.bulkInsert('inventory_transactions', [
      {
        id: 1,
        product_id: 1,
        branch_id: 1,
        transaction_type: 'adjustment',
        quantity: 2.000,
        unit_cost: 93.50,
        cost_at_transaction: 187.00,
        reference_type: 'initial_inventory',
        reference_id: null,
        metal_item_id: null,
        notes: 'Initial inventory setup',
        performed_by: 1,
        transaction_date: new Date(),
        created_at: new Date()
      },
      {
        id: 2,
        product_id: 2,
        branch_id: 1,
        transaction_type: 'adjustment',
        quantity: 1.000,
        unit_cost: 257.50,
        cost_at_transaction: 257.50,
        reference_type: 'initial_inventory',
        reference_id: null,
        metal_item_id: null,
        notes: 'Initial inventory setup',
        performed_by: 1,
        transaction_date: new Date(),
        created_at: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    // Delete in reverse order due to foreign key constraints
    await queryInterface.bulkDelete('inventory_transactions', null, {});
    await queryInterface.bulkDelete('inventory_cost_layers', null, {});
    await queryInterface.bulkDelete('inventory_balances', null, {});
    await queryInterface.bulkDelete('metal_items', null, {});
    await queryInterface.bulkDelete('metal_prices', null, {});
    await queryInterface.bulkDelete('metal_products', null, {});
    await queryInterface.bulkDelete('products', null, {});
    await queryInterface.bulkDelete('categories', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('branches', null, {});
  }
};