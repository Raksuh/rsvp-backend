import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { events, registrations, users } from './data.js';
import Event from './model/event.js';
import Registration from './model/registration.js';
import User from './model/user.js';

const connectToInMemoryDatabase = async () => {
  const mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();

  mongoose.connect(mongoUri, { dbName: 'rsvpBackendMemoryDB' });
};

export const connectToMongoDatabase = () => {
  if (process.env.NODE_ENV && process.env.NODE_ENV.trim() === 'production') {
    mongoose.connect(process.env.MONGODB_URI);
  } else {
    console.log('Use in memory database');
    connectToInMemoryDatabase();
  }

  mongoose.connection.on('connected', () => {
    console.log('Connection to MongoDB database successfully.');
    if (!process.env.NODE_ENV || process.env.NODE_ENV.trim() !== 'production') {
      console.log('Mock data in non production mode');
      User.insertMany(users);
      Event.insertMany(events);
      Registration.insertMany(registrations);
    }
  });

  mongoose.connection.on('error', (err) => {
    console.error('Error while connecting to database', err);
  });

  mongoose.connection.on('disconnected', () => {
    console.log('MongoDB connection disconnected.');
  });

  mongoose.set('debug', (collectionName, method, query) => {
    const formattedQuery = JSON.stringify(query, null, 2);
    console.log(`Mongoose: ${method} on ${collectionName}\nQuery: ${formattedQuery}`);
  });
};
