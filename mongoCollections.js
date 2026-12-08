import {dbConnection} from './mongoConnections.js';

/* This will allow you to have one reference to each collection per app */
/* Feel free to copy and paste this this */
const getCollectionFn = (collection) => {
  let _col = undefined;

  return async () => {
    if (!_col) {
      const db = await dbConnection();
      console.log('Connected to database:', JSON.stringify(db.databaseName));
          const collections = await db.listCollections().toArray();
console.log('Actual collections:', JSON.stringify(collections.map(c => c.name)));
      _col = await db.collection(collection);
    }

    return _col;
  };
};

/* Now, you can list your collections here:
NOTE: YOU WILL NEED TO CHANGE THE CODE BELOW TO HAVE THE COLLECTION(S) REQUIRED BY THE ASSIGNMENT */

export const data = getCollectionFn('plantMoisture');
