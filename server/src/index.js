import dotenv from 'dotenv';
import express from 'express';
import { MongoClient, ServerApiVersion } from 'mongodb';

dotenv.config();

const PORT = Number.parseInt(process.env.PORT ?? '5000', 10);
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = 'market_place';
const COLLECTION_NAME = 'market';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI environment variable is not set');
}

const app = express();

// Middleware (basic setup - add more as needed)
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// MongoDB connection options
const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};

const client = new MongoClient(MONGODB_URI, options);

// Global client promise for connection
let clientPromise;

// Function to connect to MongoDB
async function connectMongo() {
  if (!clientPromise) {
    clientPromise = client.connect().then(async (connectedClient) => {
      // Ping to confirm connection
      await connectedClient.db('admin').command({ ping: 1 });
      console.log('Connected to MongoDB successfully!');
      return connectedClient;
    }).catch((error) => {
      console.error('Failed to connect to MongoDB:', error);
      throw error;
    });
  }
  return clientPromise;
}

// Function to get the database
async function getDb() {
  const connectedClient = await connectMongo();
  return connectedClient.db(DB_NAME);
}

// Function to get the 'market' collection
async function getCollection() {
  const db = await getDb();
  return db.collection(COLLECTION_NAME);
}

// Example route using the collection (GET all documents from 'market')
app.get('/api/market', async (req, res) => {
  try {
    const collection = await getCollection();
    const data = await collection.find({}).toArray();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching market data:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Example route to insert a document (POST to 'market')
app.post('/api/market', async (req, res) => {
  try {
    const collection = await getCollection();
    const result = await collection.insertOne(req.body);
    res.status(201).json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error('Error inserting market data:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({ success: false, message: err.message });
});

// Bootstrap function
async function bootstrap() {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`Server ready on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();