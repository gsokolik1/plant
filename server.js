import 'dotenv/config';
import {getData, uploadSensor} from './data/getData.js';
import { MongoClient, ServerApiVersion } from 'mongodb';
import {dbConnection} from './mongoConnections.js';
import express from 'express';
import path from 'path';

const dbUri = process.env.MONGOURI; 

const app = express();
const PORT = 5000;

console.log('Loaded URI:', process.env.MONGOURI);
app.use(express.static(path.join(process.cwd())));
app.get('/', (req, res) => {
    res.sendFile(path.resolve('main.html'));
});

app.post('/api/sensor', async (req, res) => {
    try{
        const sensorData = await uploadSensor();
        
        res.json(sensorData);
        console.log('Sensor data uploaded successfully:', sensorData);
    }catch(e){
        console.error('Error uploading sensor data:', e);
        res.status(500).send('Error uploading sensor data: ' + e.message);
    }
});
app.get('/api/data', async (req, res) => {
    try{
        const testData = await getData();
        
        res.json(testData);
        console.log('Data fetched successfully:', testData);
    }catch(e){
        console.error('Error fetching data:', e);
        res.status(500).send('Error fetching data: ' + e.message);
    }
});
// Test database connection on startup
const client = new MongoClient(dbUri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (e) {
    console.error("Error connecting to MongoDB:", e);
  }






}

app.listen(PORT, () => {
    console.log(`Server listening on PORT ${PORT}`);
});

run();




