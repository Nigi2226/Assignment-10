import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('MONGODB_URI environment variable is not set');
}

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};

const client = new MongoClient(uri, options);

let clientPromise;

export async function connectMongo() {
  if (!clientPromise) {
    clientPromise = client.connect().then(async (connectedClient) => {
      await connectedClient
        .db('admin')
        .command({ ping: 1 })
        .catch((error) => {
          console.error('Failed to ping MongoDB deployment', error);
          throw error;
        });
      return connectedClient;
    });
  }
  return clientPromise;
}

export async function getDb() {
  const connectedClient = await connectMongo();
  const dbName = process.env.MONGODB_DB_NAME ?? 'freelanceMarketplace';
  return connectedClient.db(dbName);
}

export async function getCollection(name) {
  const db = await getDb();
  return db.collection(name);
}


