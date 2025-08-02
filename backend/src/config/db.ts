import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    // Use MongoDB Atlas or fallback to a mock connection for demo purposes
    const mongoUri = process.env.MONGO_URI || 'mongodb+srv://demo:demo@cluster0.mongodb.net/bhuexpert?retryWrites=true&w=majority';
    
    try {
      await mongoose.connect(mongoUri);
      console.log('MongoDB connected');
    } catch (mongoError) {
      console.error('MongoDB connection error:', mongoError);
      console.log('Starting server without MongoDB for demo purposes');
      // Continue without exiting - app will run with reduced functionality
    }
  } catch (error) {
    console.error('Error in DB setup:', error);
  }
};

export default connectDB;
