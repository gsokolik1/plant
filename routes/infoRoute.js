import {Router} from 'express';
const router = Router();
import {plantData} from '../data/index.js';
router.get('info', async (req, res) => {
  const currentMoisture = await plantData.getCurrentMoisture(); // build this out
  res.render('info', { 
    plant: {
        currentMoisture 
    }});
});

