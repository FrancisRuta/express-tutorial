import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`,
    );
    console.log(`\n MongoDB connected !!!
        ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection failed !!!\n", error);
    process.exit(1);
  }
};

export default connectDB;
