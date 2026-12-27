import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import User from "./models/User.js";

dotenv.config();

const products = [
  // Electronics
  {
    id: 101,
    title: "Wireless Headphones",
    price: 2499,
    oldPrice: 3499,
    discount: 29,
    rating: 4.7,
    reviews: 124,
    badge: "Best Seller",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  },
  {
    id: 102,
    title: "Smart Watch Pro",
    price: 2999,
    oldPrice: 4999,
    discount: 40,
    rating: 4.6,
    reviews: 89,
    badge: "Trending",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
  },
  {
    id: 103,
    title: "Portable Bluetooth Speaker",
    price: 1799,
    oldPrice: 2499,
    discount: 28,
    rating: 4.5,
    reviews: 76,
    badge: "Popular",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
  },
  {
    id: 104,
    title: "Mechanical Gaming Keyboard",
    price: 3299,
    oldPrice: 4499,
    discount: 27,
    rating: 4.8,
    reviews: 145,
    badge: "Top Rated",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
  },
  {
    id: 105,
    title: "Wireless Gaming Mouse",
    price: 1499,
    oldPrice: 2199,
    discount: 32,
    rating: 4.6,
    reviews: 98,
    badge: "New",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
  },
  {
    id: 106,
    title: "Tablet 10 Inch",
    price: 12999,
    oldPrice: 16999,
    discount: 24,
    rating: 4.6,
    reviews: 112,
    badge: "Hot Deal",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
  },

  // Books
  {
    id: 201,
    title: "Atomic Habits",
    price: 499,
    oldPrice: 799,
    discount: 38,
    rating: 4.9,
    reviews: 520,
    badge: "Best Seller",
    category: "books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",
  },
  {
    id: 202,
    title: "Clean Code Handbook",
    price: 899,
    oldPrice: 1299,
    discount: 31,
    rating: 4.8,
    reviews: 210,
    badge: "Top Rated",
    category: "books",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80",
  },
  {
    id: 203,
    title: "The Psychology of Money",
    price: 399,
    oldPrice: 599,
    discount: 33,
    rating: 4.8,
    reviews: 340,
    badge: "Trending",
    category: "books",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80",
  },
  {
    id: 204,
    title: "Deep Work",
    price: 449,
    oldPrice: 699,
    discount: 36,
    rating: 4.7,
    reviews: 185,
    badge: "Popular",
    category: "books",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80",
  },

  // Clothes
  {
    id: 301,
    title: "Classic Olive Hoodie",
    price: 1299,
    oldPrice: 1999,
    discount: 35,
    rating: 4.6,
    reviews: 94,
    badge: "Trending",
    category: "clothes",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
  },
  {
    id: 302,
    title: "Minimal White Sneakers",
    price: 2199,
    oldPrice: 3299,
    discount: 33,
    rating: 4.7,
    reviews: 168,
    badge: "Best Seller",
    category: "clothes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  },
  {
    id: 303,
    title: "Denim Casual Jacket",
    price: 1899,
    oldPrice: 2799,
    discount: 32,
    rating: 4.5,
    reviews: 73,
    badge: "New",
    category: "clothes",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
  },
  {
    id: 304,
    title: "Cotton Crewneck T-Shirt",
    price: 599,
    oldPrice: 999,
    discount: 40,
    rating: 4.4,
    reviews: 215,
    badge: "Value Pick",
    category: "clothes",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  },

  // Appliances
  {
    id: 401,
    title: "Espresso Coffee Maker",
    price: 4999,
    oldPrice: 6999,
    discount: 29,
    rating: 4.8,
    reviews: 132,
    badge: "Best Seller",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&q=80",
  },
  {
    id: 402,
    title: "Modern Air Purifier",
    price: 5499,
    oldPrice: 7499,
    discount: 27,
    rating: 4.6,
    reviews: 84,
    badge: "Top Rated",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
  },
  {
    id: 403,
    title: "Stainless Electric Kettle",
    price: 1199,
    oldPrice: 1799,
    discount: 33,
    rating: 4.5,
    reviews: 156,
    badge: "Popular",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=600&q=80",
  },
  {
    id: 404,
    title: "Digital Table Lamp",
    price: 1499,
    oldPrice: 2199,
    discount: 32,
    rating: 4.7,
    reviews: 67,
    badge: "New",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
  },
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set in backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    for (const product of products) {
      await Product.findOneAndUpdate(
        { id: product.id },
        { $set: product },
        { upsert: true, new: true }
      );
    }
    console.log(`Seeded ${products.length} products with images!`);

    const existingUser = await User.findOne({ email: "niyas@gmail.com" });
    if (!existingUser) {
      await User.create({
        name: "Niyas",
        email: "niyas@gmail.com",
        phone: "9876543210",
        password: "password123",
        role: "admin",
        cart: [],
        orders: [],
      });
      console.log("Seeded default admin user: niyas@gmail.com / password123");
    }

    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
