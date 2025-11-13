import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = "mongodb+srv://nigishikder_db_user:oBoROcYzr1dkM5Ip@cluster0.pgo2qgk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server (optional starting in v4.7)
    await client.connect();
    console.log('Connected to MongoDB Atlas!');
    
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (error) {
    console.error("Connection failed:", error.message);
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
    console.log('Connection closed.');
  }
}

run().catch(console.dir);