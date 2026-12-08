#include <WiFiNINA.h> 
#include <ArduinoJson.h>

const int sensorPin = A0; 
int sensorValue = 0; 
int dry_val = 0; 
int wet_val = 445; 

char ssid[] = "Spatch"; 
char pwd[] = "EvanRyanGabs!"; 


 char serverAddress[] = "192.168.1.129";

int port = 5000;

WiFiClient client; // Using standard WiFiClient instead

void setup() { 
  Serial.begin(9600); 
  delay(2000); 
  while (!Serial); 
  
  WiFi.begin(ssid, pwd); 
  while (WiFi.status() != WL_CONNECTED) { 
    Serial.print("Connecting... Status code: ");
    Serial.println(WiFi.status()); 
    delay(500);
  } 
  Serial.println("Connected!"); 
  Serial.print("Arduino IP: ");
  Serial.println(WiFi.localIP()); 
} 

String jsonify(int moisturePercent){ 
  JsonDocument doc; 
  doc["sensor"] = "Moisture Sensor"; 
  doc["Moisture"] = moisturePercent; 
  
  String output; 
  serializeJson(doc, output); 
  return output; 
} 

void loop() { 
  sensorValue = analogRead(sensorPin); 
  int moisturePercent = map(sensorValue, dry_val, wet_val, 0, 100); 
  
  String payload = jsonify(moisturePercent); 
  
  Serial.print("Sending payload: ");
  Serial.println(payload);

  // Connect directly to Python server
  if (client.connect(serverAddress, port)) {
    // Send standard raw HTTP POST headers
    client.println("POST /data HTTP/1.1");
    client.print("Host: ");
    client.println(serverAddress);
    client.println("Content-Type: application/json");
    client.print("Content-Length: ");
    client.println(payload.length());
    client.println("Connection: close");
    client.println(); // Blank line indicating end of headers
    client.print(payload); // Send JSON data
    
    Serial.println("Data sent successfully!");
  } else {
    Serial.println("Connection to Python server failed.");
  }

  // Read response back from server to clear the buffer
  while (client.available()) {
    char c = client.read();
    Serial.write(c);
  }
  client.stop();

  delay(10000); 
}
