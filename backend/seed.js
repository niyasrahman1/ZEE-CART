import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import User from "./models/User.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, "../server/db.json");

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set in backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const raw = fs.readFileSync(dbPath, "utf-8");
    const data = JSON.parse(raw);

    // Seed Products (upsert by numeric id)
    if (Array.isArray(data.products)) {
      for (const product of data.products) {
        await Product.findOneAndUpdate(
          { id: product.id },
          { $set: product },
          { upsert: true, new: true }
        );
      }
      console.log(`Seeded ${data.products.length} products`);
    }

    // Seed Users (only create if email does not exist so passwords get hashed via pre-save hook)
    if (Array.isArray(data.users)) {
      let created = 0;
      for (const u of data.users) {
        const exists = await User.findOne({ email: u.email.toLowerCase() });
        if (!exists) {
          await User.create({
            name: u.name,
            email: u.email.toLowerCase(),
            phone: u.phone || "",
            password: u.password || "123456",
            role: u.role || "user",
            cart: u.cart || [],
            orders: u.orders || [],
          });
          created++;
        }
      }
      console.log(`Seeded ${created} new users (${data.users.length - created} already existed)`);
    }

    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
