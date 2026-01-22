import sequelize from "#src/config/db.js";

const connectDB = async () => {
  try {
    await sequelize.authenticate();

    console.log("✅ Database connected successfully!");

await sequelize.sync({ alter: false });
    console.log("📦 Models synchronized.");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    throw error; // rethrow to stop the server if DB fails
  }
};

export default connectDB;