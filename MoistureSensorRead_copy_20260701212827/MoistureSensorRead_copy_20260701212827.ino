const int sensorPin = A0; 
int sensorValue = 0; 

void setup() { 
  // Initialize serial communication to see data 
  Serial.begin(9600); 
  while (!Serial) {
    ; // Wait for serial port to connect (needed for Nano 33 IoT)
  }
} 

void loop() { 
  sensorValue = analogRead(sensorPin); 
  Serial.println(sensorValue); // Changed to println for a clean vertical list
  delay(1000); 
}