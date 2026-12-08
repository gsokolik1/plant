from flask import Flask, request, jsonify
from pymongo import MongoClient

app = Flask(__name__)

# Replace with your actual MongoDB Atlas connection string
MONGO_URI = "mongodb+srv://gsokolik04_db_user:Sm3llie0403@cluster0.1ob3of0.mongodb.net/?appName=Cluster0"


# Initialize MongoDB Client
client = MongoClient(MONGO_URI)
db = client["PlantMoisture"]       # Your database name
collection = db["plantMoisture"]    # Your collection name

@app.route('/data', methods=['POST'])
def receive_data():
    try:
        # check for json and if so -> Grab JSON data sent from the Arduino
        data = request.json
        if not data:
            return jsonify({"status": "error", "message": "No JSON payload received"}), 400
        
        # Insert directly into MongoDB Atlas
        result = collection.insert_one(data)
        print(f"Successfully inserted document with ID: {result.inserted_id}")
        
        return jsonify({"status": "success", "id": str(result.inserted_id)}), 200
        
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    # Runs the server on port 5000 and makes it visible to your local network
    app.run(host='0.0.0.0', port=5000, debug=True)
