import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@blueslice.com' },
    update: {},
    create: {
      email: 'admin@blueslice.com',
      password: hashedPassword,
      name: 'Admin',
      role: 'admin',
    },
  });

  // Create products
  const products = [
    // Signature Product
    {
      name: 'Whole Cheese Head',
      description: 'Our legendary signature creation — a massive dome of melted artisan cheeses over hand-stretched dough, baked to golden perfection. A showstopper meant for sharing.',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop',
      category: 'signature',
      isSignature: true,
    },
    // Pizzas
    {
      name: 'Classic Margherita',
      description: 'San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil on our hand-tossed dough.',
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=400&fit=crop',
      category: 'pizzas',
    },
    {
      name: 'Pepperoni Supreme',
      description: 'Loaded with premium pepperoni, mozzarella, and our signature tomato sauce. A crowd favorite.',
      price: 16.99,
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=400&fit=crop',
      category: 'pizzas',
    },
    {
      name: 'BBQ Chicken',
      description: 'Grilled chicken, red onions, cilantro, and smoked gouda drizzled with tangy BBQ sauce.',
      price: 17.99,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
      category: 'pizzas',
    },
    {
      name: 'Veggie Garden',
      description: 'Bell peppers, mushrooms, black olives, red onions, tomatoes, and spinach on garlic white sauce.',
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=600&h=400&fit=crop',
      category: 'pizzas',
    },
    {
      name: 'Meat Lovers',
      description: 'Italian sausage, pepperoni, bacon, ham, and ground beef with extra mozzarella.',
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=600&h=400&fit=crop',
      category: 'pizzas',
    },
    {
      name: 'Hawaiian Bliss',
      description: 'Smoked ham, fresh pineapple, mozzarella, and a touch of jalapeño on tomato sauce.',
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop',
      category: 'pizzas',
    },
    // Salads
    {
      name: 'Caesar Salad',
      description: 'Crisp romaine lettuce, parmesan, croutons, and creamy Caesar dressing.',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop',
      category: 'salads',
    },
    {
      name: 'Greek Salad',
      description: 'Cucumbers, tomatoes, red onion, kalamata olives, feta cheese, and herb vinaigrette.',
      price: 10.99,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop',
      category: 'salads',
    },
    {
      name: 'Garden Fresh Salad',
      description: 'Mixed greens, cherry tomatoes, carrots, cucumbers, and balsamic vinaigrette.',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
      category: 'salads',
    },
    // Drinks
    {
      name: 'Fresh Lemonade',
      description: 'House-squeezed lemonade with a hint of mint. Refreshing and naturally sweet.',
      price: 4.99,
      image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=400&fit=crop',
      category: 'drinks',
    },
    {
      name: 'Iced Tea',
      description: 'Cold-brewed black tea served over ice with lemon. Available sweetened or unsweetened.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop',
      category: 'drinks',
    },
    {
      name: 'Italian Soda',
      description: 'Sparkling water with your choice of fruit syrup. Available in raspberry, peach, and vanilla.',
      price: 4.49,
      image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&h=400&fit=crop',
      category: 'drinks',
    },
    {
      name: 'Craft Root Beer',
      description: 'Small-batch brewed root beer with notes of vanilla and sassafras.',
      price: 4.99,
      image: 'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=600&h=400&fit=crop',
      category: 'drinks',
    },
    // Cheese Sticks
    {
      name: 'Classic Cheese Sticks',
      description: 'Golden-fried mozzarella sticks served with marinara dipping sauce. Crispy outside, melty inside.',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=600&h=400&fit=crop',
      category: 'cheese-sticks',
    },
    {
      name: 'Garlic Parmesan Sticks',
      description: 'Baked breadsticks brushed with garlic butter and topped with parmesan. Served with ranch.',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1619221882220-947b3d3c8861?w=600&h=400&fit=crop',
      category: 'cheese-sticks',
    },
    {
      name: 'Jalapeño Cheese Sticks',
      description: 'Spicy jalapeño and pepper jack cheese sticks with chipotle ranch dipping sauce.',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&h=400&fit=crop',
      category: 'cheese-sticks',
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: products.indexOf(product) + 1 },
      update: product,
      create: product,
    });
  }

  // Create some sample orders
  const sampleOrders = [
    {
      orderNumber: 'PZA-DEMO-0001',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      customerPhone: '555-0101',
      status: 'completed',
      totalAmount: 41.97,
      items: [
        { productId: 2, quantity: 1, price: 14.99 },
        { productId: 3, quantity: 1, price: 16.99 },
        { productId: 8, quantity: 1, price: 9.99 },
      ],
    },
    {
      orderNumber: 'PZA-DEMO-0002',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      status: 'preparing',
      totalAmount: 49.98,
      items: [
        { productId: 1, quantity: 2, price: 24.99 },
      ],
    },
    {
      orderNumber: 'PZA-DEMO-0003',
      customerName: 'Bob Wilson',
      customerPhone: '555-0303',
      status: 'new',
      totalAmount: 37.96,
      items: [
        { productId: 4, quantity: 1, price: 17.99 },
        { productId: 6, quantity: 1, price: 18.99 },
        { productId: 12, quantity: 1, price: 3.99 },
      ],
    },
  ];

  for (const order of sampleOrders) {
    const { items, ...orderData } = order;
    const existingOrder = await prisma.order.findUnique({
      where: { orderNumber: order.orderNumber },
    });
    if (!existingOrder) {
      await prisma.order.create({
        data: {
          ...orderData,
          items: { create: items },
        },
      });
    }
  }

  console.log('Seed data created successfully!');
  console.log('Admin login: admin@blueslice.com / admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
