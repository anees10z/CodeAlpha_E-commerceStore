
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

const products = [
  // ELECTRONICS
  {
    name: "Wireless Bluetooth Headphones",
    description: "Premium wireless headphones with clear sound, deep bass and comfortable ear cushions.",
    price: 1499,
    category: "Electronics",
    stock: 25,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    name: "Mechanical Gaming Keyboard",
    description: "Mechanical keyboard with responsive keys, RGB lighting and durable design.",
    price: 2499,
    category: "Electronics",
    stock: 18,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
  },
  {
    name: "Smart Watch",
    description: "Modern smartwatch with fitness tracking and smart notifications.",
    price: 1999,
    category: "Electronics",
    stock: 20,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse suitable for work, study and gaming.",
    price: 799,
    category: "Electronics",
    stock: 30,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
  },
  {
    name: "Digital Camera",
    description: "Compact digital camera for capturing memorable moments.",
    price: 8999,
    category: "Electronics",
    stock: 8,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with rich audio for indoor and outdoor use.",
    price: 1199,
    category: "Electronics",
    stock: 16,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    name: "Wireless Earbuds",
    description: "Compact wireless earbuds with clear audio and convenient charging case.",
    price: 1299,
    category: "Electronics",
    stock: 24,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
  },
  {
    name: "Laptop",
    description: "Powerful everyday laptop suitable for productivity and entertainment.",
    price: 45999,
    category: "Electronics",
    stock: 10,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    name: "Tablet",
    description: "Lightweight tablet for reading, browsing and everyday entertainment.",
    price: 15999,
    category: "Electronics",
    stock: 14,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"
  },
  {
    name: "Gaming Controller",
    description: "Comfortable gaming controller with responsive buttons and ergonomic grips.",
    price: 1799,
    category: "Electronics",
    stock: 19,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600"
  },
  {
    name: "Portable Power Bank",
    description: "High-capacity portable power bank for charging devices on the go.",
    price: 999,
    category: "Electronics",
    stock: 32,
    image: "https://images.unsplash.com/photo-1609592424746-6e5b1f0e5f9b?w=600"
  },
  {
    name: "LED Desk Lamp",
    description: "Modern LED desk lamp suitable for studying and working.",
    price: 899,
    category: "Electronics",
    stock: 21,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
  },
  {
    name: "USB-C Hub",
    description: "Multiport USB-C hub for connecting multiple devices and accessories.",
    price: 1099,
    category: "Electronics",
    stock: 17,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600"
  },
  {
    name: "Computer Monitor",
    description: "Full HD computer monitor with a clear display for work and entertainment.",
    price: 8999,
    category: "Electronics",
    stock: 9,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600"
  },

  // FASHION
  {
    name: "Running Shoes",
    description: "Lightweight and comfortable running shoes for everyday use.",
    price: 1799,
    category: "Fashion",
    stock: 15,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    name: "Classic Sunglasses",
    description: "Stylish sunglasses with a lightweight frame for everyday wear.",
    price: 599,
    category: "Fashion",
    stock: 35,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    name: "Casual T-Shirt",
    description: "Comfortable everyday cotton T-shirt with a simple modern style.",
    price: 499,
    category: "Fashion",
    stock: 40,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    name: "Denim Jacket",
    description: "Classic denim jacket with a comfortable fit and stylish appearance.",
    price: 1899,
    category: "Fashion",
    stock: 13,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
  },
  {
    name: "Men's Casual Shirt",
    description: "Stylish casual shirt suitable for everyday wear and outings.",
    price: 899,
    category: "Fashion",
    stock: 26,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
  },
  {
    name: "Women's Handbag",
    description: "Elegant handbag with spacious compartments for daily essentials.",
    price: 1499,
    category: "Fashion",
    stock: 18,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    name: "Sports Hoodie",
    description: "Comfortable hoodie suitable for workouts and casual outings.",
    price: 1299,
    category: "Fashion",
    stock: 22,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
  },
  {
    name: "Classic Denim Jeans",
    description: "Comfortable denim jeans with a versatile everyday design.",
    price: 1199,
    category: "Fashion",
    stock: 20,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
  },
  {
    name: "White Sneakers",
    description: "Minimal white sneakers suitable for casual everyday outfits.",
    price: 1599,
    category: "Fashion",
    stock: 16,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
  },
  {
    name: "Winter Sweater",
    description: "Soft and warm sweater designed for comfortable winter wear.",
    price: 1399,
    category: "Fashion",
    stock: 12,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600"
  },

  // ACCESSORIES
  {
    name: "Travel Backpack",
    description: "Spacious and durable backpack for travel, college and daily use.",
    price: 1299,
    category: "Accessories",
    stock: 22,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    name: "Casual Wrist Watch",
    description: "Elegant wrist watch with a clean and timeless design.",
    price: 1599,
    category: "Accessories",
    stock: 12,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
  },
  {
    name: "Leather Wallet",
    description: "Compact wallet with multiple card slots and a practical design.",
    price: 699,
    category: "Accessories",
    stock: 28,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"
  },
  {
    name: "Leather Belt",
    description: "Classic leather belt suitable for formal and casual outfits.",
    price: 499,
    category: "Accessories",
    stock: 30,
    image: "https://images.unsplash.com/photo-1624222247344-550fb8a5a5a0?w=600"
  },
  {
    name: "Travel Duffel Bag",
    description: "Spacious duffel bag ideal for gym sessions and weekend trips.",
    price: 1199,
    category: "Accessories",
    stock: 15,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    name: "Minimalist Backpack",
    description: "Lightweight backpack with a clean design for everyday essentials.",
    price: 999,
    category: "Accessories",
    stock: 19,
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600"
  },
  {
    name: "Classic Cap",
    description: "Adjustable casual cap suitable for outdoor activities and daily wear.",
    price: 349,
    category: "Accessories",
    stock: 40,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600"
  },
  {
    name: "Travel Water Bottle",
    description: "Reusable water bottle designed for travel, gym and everyday hydration.",
    price: 399,
    category: "Accessories",
    stock: 35,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600"
  },

  // HOME & KITCHEN
  {
    name: "Ceramic Coffee Mug",
    description: "Elegant ceramic coffee mug for enjoying your favourite beverages.",
    price: 299,
    category: "Home & Kitchen",
    stock: 45,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
  },
  {
    name: "Modern Table Lamp",
    description: "Decorative table lamp that adds a warm touch to your room.",
    price: 799,
    category: "Home & Kitchen",
    stock: 14,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
  },
  {
    name: "Decorative Indoor Plant",
    description: "Beautiful indoor plant suitable for decorating home and office spaces.",
    price: 499,
    category: "Home & Kitchen",
    stock: 25,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"
  },
  {
    name: "Wall Clock",
    description: "Modern wall clock with a clean design for home interiors.",
    price: 599,
    category: "Home & Kitchen",
    stock: 18,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600"
  },
  {
    name: "Throw Pillow",
    description: "Soft decorative cushion suitable for sofas and bedroom interiors.",
    price: 449,
    category: "Home & Kitchen",
    stock: 32,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"
  },
  {
    name: "Ceramic Dinner Set",
    description: "Stylish ceramic dinnerware set for everyday dining and special occasions.",
    price: 1499,
    category: "Home & Kitchen",
    stock: 11,
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600"
  },
  {
    name: "Storage Organizer",
    description: "Practical storage organizer for keeping household essentials arranged.",
    price: 699,
    category: "Home & Kitchen",
    stock: 20,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600"
  },
  {
    name: "Bedsheet Set",
    description: "Soft and comfortable bedsheet set for a relaxing sleeping experience.",
    price: 999,
    category: "Home & Kitchen",
    stock: 17,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"
  },

  // SPORTS & FITNESS
  {
    name: "Football",
    description: "Durable football suitable for training, practice and recreational matches.",
    price: 799,
    category: "Sports & Fitness",
    stock: 20,
    image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=600"
  },
  {
    name: "Yoga Mat",
    description: "Comfortable non-slip yoga mat for exercise and stretching routines.",
    price: 599,
    category: "Sports & Fitness",
    stock: 27,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600"
  },
  {
    name: "Dumbbell Set",
    description: "Compact dumbbell set suitable for strength training at home.",
    price: 1499,
    category: "Sports & Fitness",
    stock: 13,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600"
  },
  {
    name: "Cricket Bat",
    description: "Comfortable cricket bat suitable for practice and recreational games.",
    price: 1199,
    category: "Sports & Fitness",
    stock: 10,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600"
  },
  {
    name: "Skipping Rope",
    description: "Lightweight skipping rope for cardio and daily fitness workouts.",
    price: 199,
    category: "Sports & Fitness",
    stock: 38,
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=600"
  },
  {
    name: "Gym Gloves",
    description: "Comfortable workout gloves designed for improved grip during training.",
    price: 349,
    category: "Sports & Fitness",
    stock: 24,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600"
  },
  {
    name: "Basketball",
    description: "Durable basketball suitable for outdoor courts and regular practice.",
    price: 899,
    category: "Sports & Fitness",
    stock: 16,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600"
  },

  // BEAUTY & PERSONAL CARE
  {
    name: "Skincare Face Wash",
    description: "Gentle daily face wash designed to cleanse skin and remove impurities.",
    price: 249,
    category: "Beauty & Personal Care",
    stock: 35,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600"
  },
  {
    name: "Moisturizing Cream",
    description: "Daily moisturizing cream for soft and hydrated skin.",
    price: 399,
    category: "Beauty & Personal Care",
    stock: 28,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
  },
  {
    name: "Perfume",
    description: "Refreshing everyday fragrance with a pleasant and long-lasting scent.",
    price: 799,
    category: "Beauty & Personal Care",
    stock: 19,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
  },
  {
    name: "Hair Care Shampoo",
    description: "Everyday hair cleansing shampoo for a fresh and clean feel.",
    price: 299,
    category: "Beauty & Personal Care",
    stock: 30,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
  },
  {
    name: "Makeup Brush Set",
    description: "Soft makeup brushes suitable for everyday makeup application.",
    price: 499,
    category: "Beauty & Personal Care",
    stock: 22,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"
  },
  {
    name: "Sunscreen Lotion",
    description: "Daily sunscreen lotion for outdoor skincare protection.",
    price: 349,
    category: "Beauty & Personal Care",
    stock: 26,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600"
  },

  // BOOKS & STATIONERY
  {
    name: "Programming Fundamentals Book",
    description: "Beginner-friendly programming book covering essential coding concepts.",
    price: 599,
    category: "Books & Stationery",
    stock: 18,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
  },
  {
    name: "Notebook Set",
    description: "Set of notebooks suitable for school, college and office notes.",
    price: 249,
    category: "Books & Stationery",
    stock: 45,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600"
  },
  {
    name: "Ballpoint Pen Set",
    description: "Smooth-writing ballpoint pens suitable for everyday writing.",
    price: 149,
    category: "Books & Stationery",
    stock: 50,
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600"
  },
  {
    name: "Study Table Organizer",
    description: "Compact desk organizer for arranging stationery and study essentials.",
    price: 399,
    category: "Books & Stationery",
    stock: 21,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600"
  },
  {
    name: "Art Sketchbook",
    description: "Quality sketchbook suitable for drawing, sketching and creative ideas.",
    price: 299,
    category: "Books & Stationery",
    stock: 25,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
  },
  {
    name: "Desk Calendar",
    description: "Simple desk calendar for tracking daily schedules and important dates.",
    price: 199,
    category: "Books & Stationery",
    stock: 30,
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600"
  }
];

const seedProducts = async () => {
  try {
    await connectDB();

    for (const product of products) {
      await Product.findOneAndUpdate(
        { name: product.name },
        { $set: product },
        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      );
    }

    console.log(`${products.length} sample products seeded successfully!`);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
