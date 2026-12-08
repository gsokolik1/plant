import {data} from '../mongoCollections.js';

const exportedMethods = {
 async  getData() {
    
    const Data = await data();

console.log('Collection name:', Data.collectionName);
const count = await Data.countDocuments();
console.log('Document count:', count);
    return Data.find().toArray();
}
,
 async  uploadSensor() {
    const Data = await data();
    const TestData = {
        sensorId: "sensor_1",
        moistureLevel: 45,
        timestamp: new Date()
    };
    console.log('Inserting test data:', TestData);

    return Data.insertOne(TestData);
},
async getCurrentMoisture() {
    const Data = await data();
    const latestData = await Data.find().sort({ timestamp: -1 }).limit(1).toArray();
    return latestData.length > 0 ? latestData[0].moistureLevel : null;
}
}


export default exportedMethods;

