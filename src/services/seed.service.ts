import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Product } from '../entities/product.entity';
import { Order } from '../entities/order.entity';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async seedData() {
    console.log('🌱 Starting data seeding...');

    try {
      // Check if data already exists
      const userCount = await this.userRepository.count();
      const productCount = await this.productRepository.count();
      const orderCount = await this.orderRepository.count();

      if (userCount > 0 || productCount > 0 || orderCount > 0) {
        console.log('📊 Data already exists, skipping seeding...');
        return;
      }

      // Seed Users
      await this.seedUsers();

      // Seed Products
      await this.seedProducts();

      // Seed Orders
      await this.seedOrders();

      console.log('✅ Data seeding completed successfully!');
    } catch (error) {
      console.error('❌ Error during seeding:', error);
    }
  }

  private async seedUsers() {
    console.log('👥 Seeding users...');

    const users = [];
    const firstNames = [
      'John',
      'Jane',
      'Mike',
      'Sarah',
      'David',
      'Lisa',
      'Tom',
      'Emma',
      'Chris',
      'Anna',
    ];
    const lastNames = [
      'Smith',
      'Johnson',
      'Williams',
      'Brown',
      'Jones',
      'Garcia',
      'Miller',
      'Davis',
      'Rodriguez',
      'Martinez',
    ];
    const domains = [
      'gmail.com',
      'yahoo.com',
      'hotmail.com',
      'outlook.com',
      'example.com',
    ];

    for (let i = 0; i < 200; i++) {
      const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const domain = domains[Math.floor(Math.random() * domains.length)];

      users.push({
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${domain}`,
      });
    }

    await this.userRepository.save(users);
    console.log(`✅ Created ${users.length} users`);
  }

  private async seedProducts() {
    console.log('🛍️ Seeding products...');

    const products = [];
    const categories = [
      'Electronics',
      'Clothing',
      'Books',
      'Home & Garden',
      'Sports',
      'Beauty',
      'Toys',
      'Automotive',
    ];
    const productNames = [
      'Wireless Headphones',
      'Smart Watch',
      'Laptop Stand',
      'Bluetooth Speaker',
      'Phone Case',
      'Cotton T-Shirt',
      'Denim Jeans',
      'Running Shoes',
      'Winter Jacket',
      'Summer Dress',
      'Programming Book',
      'Cookbook',
      'Novel',
      'Biography',
      'Textbook',
      'Garden Tools',
      'Plant Pot',
      'LED Lights',
      'Coffee Maker',
      'Vacuum Cleaner',
      'Tennis Racket',
      'Yoga Mat',
      'Dumbbells',
      'Basketball',
      'Soccer Ball',
      'Face Cream',
      'Shampoo',
      'Perfume',
      'Lipstick',
      'Moisturizer',
      'Action Figure',
      'Board Game',
      'Puzzle',
      'Building Blocks',
      'Doll',
      'Car Phone Mount',
      'Air Freshener',
      'Floor Mats',
      'Steering Wheel Cover',
      'Tire Gauge',
    ];

    for (let i = 0; i < 200; i++) {
      const name =
        productNames[Math.floor(Math.random() * productNames.length)];
      const category =
        categories[Math.floor(Math.random() * categories.length)];

      products.push({
        name: `${name} ${i + 1}`,
        description: `High-quality ${name.toLowerCase()} perfect for everyday use. Features premium materials and excellent durability.`,
        price: Math.round((Math.random() * 500 + 10) * 100) / 100, // $10-$510
        stock_quantity: Math.floor(Math.random() * 100),
        category: category,
        sku: `SKU-${String(i + 1).padStart(6, '0')}`,
      });
    }

    await this.productRepository.save(products);
    console.log(`✅ Created ${products.length} products`);
  }

  private async seedOrders() {
    console.log('📦 Seeding orders...');

    const orders = [];
    const statuses = [
      'pending',
      'processing',
      'shipped',
      'delivered',
      'cancelled',
    ];
    const paymentMethods = [
      'Credit Card',
      'PayPal',
      'Bank Transfer',
      'Cash on Delivery',
      'Apple Pay',
    ];
    const cities = [
      'New York',
      'Los Angeles',
      'Chicago',
      'Houston',
      'Phoenix',
      'Philadelphia',
      'San Antonio',
      'San Diego',
      'Dallas',
      'San Jose',
    ];

    for (let i = 0; i < 200; i++) {
      const firstName = [
        'John',
        'Jane',
        'Mike',
        'Sarah',
        'David',
        'Lisa',
        'Tom',
        'Emma',
      ][Math.floor(Math.random() * 8)];
      const lastName = [
        'Smith',
        'Johnson',
        'Williams',
        'Brown',
        'Jones',
        'Garcia',
        'Miller',
        'Davis',
      ][Math.floor(Math.random() * 8)];
      const city = cities[Math.floor(Math.random() * cities.length)];

      orders.push({
        customer_name: `${firstName} ${lastName}`,
        customer_email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
        shipping_address: `${Math.floor(Math.random() * 9999) + 1} Main St, ${city}, ${
          ['NY', 'CA', 'TX', 'FL', 'IL'][Math.floor(Math.random() * 5)]
        } ${Math.floor(Math.random() * 90000) + 10000}`,
        total_amount: Math.round((Math.random() * 1000 + 20) * 100) / 100, // $20-$1020
        status: statuses[Math.floor(Math.random() * statuses.length)],
        payment_method:
          paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
        notes: i % 3 === 0 ? `Special instructions for order ${i + 1}` : null,
      });
    }

    await this.orderRepository.save(orders);
    console.log(`✅ Created ${orders.length} orders`);
  }
}
