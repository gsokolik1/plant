import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://gsokolik04_db_user:Sm3llie0403@cluster0.1ob3of0.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

async function run() {
  await client.connect();
  const db = client.db("sample_mflix");
  const collections = await db.listCollections().toArray();
  console.log("Collections:", collections.map(c => c.name));
  const count = await db.collection("movies").countDocuments();
  console.log("Movie count:", count);
  await client.close();
}

run().catch(console.error);