-- ============================================================
-- IoT Master — Seed Data
-- Run AFTER schema.sql to populate sample IoT components
-- and projects for testing.
-- ============================================================

USE iot_master;

-- 👤 Admin User (password: admin123 – plain text) ─────────
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Admin', 'admin@iotmaster.com',
 'admin123',
 'ADMIN');

-- ── Sample IoT Components ─────────────────────────────────────
INSERT IGNORE INTO iot_components
  (name, category, description, difficulty_level, operating_voltage, interface_type,
   working_principle, specifications, applications, wiring_info, usage_instructions,
   image_url, youtube_url, purchase_url)
VALUES

('Arduino Uno R3',
 'Microcontroller',
 'The most popular open-source microcontroller board based on the ATmega328P. Perfect for beginners and rapid prototyping.',
 'Beginner', '5V DC', 'USB / Digital / Analog',
 'The ATmega328P microcontroller runs user-uploaded sketches that read inputs (sensors, buttons) and control outputs (LEDs, motors, displays) at up to 16 MHz.',
 'CPU: ATmega328P @ 16MHz\nFlash: 32KB\nSRAM: 2KB\nDigital I/O: 14 pins\nAnalog In: 6 pins\nPWM: 6 pins',
 'Home automation, robotics, weather stations, IoT sensors, LED control',
 'Connect VIN to 5V supply, GND to ground. Use digital pins 0-13 for GPIO, A0-A5 for analog reading.',
 'Install Arduino IDE, select "Arduino Uno" as board, upload Blink sketch to verify operation.',
 'https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg',
 'https://www.youtube.com/watch?v=fJWR7dBuc18',
 'https://www.amazon.in/s?k=arduino+uno'),

('DHT11 Temperature & Humidity Sensor',
 'Sensor',
 'Low-cost digital sensor for measuring temperature (0–50°C) and humidity (20–80% RH). Ideal for indoor environment monitoring.',
 'Beginner', '3.3V–5V', 'Single-wire Digital',
 'Uses a capacitive humidity sensor and thermistor to measure ambient air. A built-in ADC converts readings and sends them digitally via a proprietary single-bus protocol.',
 'Temperature range: 0–50°C ±2°C\nHumidity range: 20–80% RH ±5%\nSampling rate: 1 Hz\nOutput: Single-wire serial',
 'Weather stations, HVAC control, greenhouse monitoring, IoT dashboards',
 'Pin 1 (VCC) → 3.3/5V\nPin 2 (Data) → MCU GPIO + 10kΩ pull-up to VCC\nPin 4 (GND) → Ground',
 'Install DHT library in Arduino IDE. Call dht.readTemperature() and dht.readHumidity() with 2-second delay between reads.',
 'https://components101.com/sites/default/files/component_image/DHT11-Sensor.jpg',
 'https://www.youtube.com/watch?v=OogldLc9uYc',
 'https://www.amazon.in/s?k=dht11+sensor'),

('HC-SR04 Ultrasonic Sensor',
 'Sensor',
 'Measures distances from 2cm to 400cm using sound waves. Perfect for obstacle detection and robotic navigation.',
 'Beginner', '5V DC', 'Digital (Trigger/Echo)',
 'Sends a 40kHz ultrasonic burst via the Trigger pin and measures the time for the echo to return. Distance = (time × 0.034) / 2 cm.',
 'Range: 2–400 cm\nAccuracy: ±3mm\nFrequency: 40kHz\nTrigger pulse: 10µs\nAngle: <15°',
 'Robotics obstacle avoidance, parking sensors, liquid level measurement, security systems',
 'VCC → 5V\nGND → GND\nTrig → MCU GPIO output pin\nEcho → MCU GPIO input pin',
 'Send 10µs HIGH pulse to Trig, measure Echo HIGH duration, calculate: distance = duration * 0.034 / 2',
 NULL,
 'https://www.youtube.com/watch?v=ZejQOX69K5M',
 'https://www.amazon.in/s?k=hc-sr04'),

('ESP8266 NodeMCU',
 'Microcontroller',
 'Wi-Fi enabled microcontroller module (ESP8266 chip) with built-in TCP/IP stack. Ideal for IoT and internet-connected projects.',
 'Intermediate', '3.3V / USB 5V', 'Wi-Fi / UART / I2C / SPI',
 'The ESP8266 SoC integrates a 32-bit Tensilica L106 processor and 802.11 b/g/n Wi-Fi. The NodeMCU firmware exposes Lua scripting; Arduino IDE support is also available.',
 'CPU: 80/160 MHz 32-bit\nWi-Fi: 802.11 b/g/n\nGPIO: 11 digital\nADC: 1 (3.3V max)\nFlash: 4MB\nUSB: CH340 / CP2102',
 'Smart home devices, IoT sensors, web servers, MQTT clients, cloud data logging',
 'Power via USB or VIN (5V). GPIO pins are 3.3V logic — do NOT connect 5V sensors directly.',
 'Install ESP8266 board package in Arduino IDE. Set board to "NodeMCU 1.0". Use WiFi.begin(ssid,pass) to connect.',
 'https://components101.com/sites/default/files/component_image/NodeMCU-ESP8266-Pinout.jpg',
 'https://www.youtube.com/watch?v=G6CqvhXpBKM',
 'https://www.amazon.in/s?k=nodemcu+esp8266'),

('16x2 LCD Display (I2C)',
 'Display',
 'Character LCD with I2C backpack module. Shows 2 rows × 16 characters. Reduces wiring from 16 pins to just 4 (VCC, GND, SDA, SCL).',
 'Beginner', '5V DC', 'I2C (SDA/SCL)',
 'HD44780 controller drives the LCD matrix. The I2C backpack (PCF8574) converts I2C commands to the 4/8-bit parallel interface, drastically reducing wiring.',
 'Characters: 16×2\nController: HD44780\nI2C Address: 0x27 or 0x3F\nBacklight: Blue/Green LED\nContrast: Adjustable via potentiometer',
 'Status displays, sensor readouts, simple menus, clocks, IoT status boards',
 'VCC → 5V, GND → GND, SDA → A4 (Arduino Uno), SCL → A5 (Arduino Uno)',
 'Install LiquidCrystal_I2C library. Run I2C scanner to find address. lcd.begin(16,2); lcd.print("Hello IoT!");',
 NULL,
 'https://www.youtube.com/watch?v=Mr9FQKcrGpA',
 'https://www.amazon.in/s?k=16x2+lcd+i2c'),

('PIR Motion Sensor (HC-SR501)',
 'Sensor',
 'Passive infrared sensor that detects motion of warm bodies (humans, animals) within a 5–7 meter range. Adjustable sensitivity and delay.',
 'Beginner', '5V–12V DC', 'Digital Output',
 'Two pyroelectric sensors detect changes in infrared radiation (body heat). The BISS0001 IC amplifies and digitises the differential signal to produce a HIGH output when motion is detected.',
 'Detection range: 3–7m (adjustable)\nDetection angle: 120°\nOutput: 3.3V digital HIGH/LOW\nDelay time: 0.3s–5min (adjustable)\nVoltage: 5V–20V',
 'Security alarms, automatic lighting, visitor counters, smart switches, surveillance',
 'VCC → 5V–12V, GND → GND, OUT → MCU GPIO input. Adjust sensitivity and time pots on board.',
 'digitalRead(PIR_PIN). Output is HIGH when motion detected. Add 30s warm-up time after power on.',
 NULL,
 'https://www.youtube.com/watch?v=3vO9BHBR8SY',
 'https://www.amazon.in/s?k=pir+sensor+hc-sr501'),

('L298N Motor Driver',
 'Actuator',
 'Dual H-bridge motor driver capable of driving 2 DC motors or 1 stepper motor with up to 2A per channel. Supports PWM speed control.',
 'Intermediate', '5V logic / 5–46V motor', 'Digital (IN1-IN4, ENA, ENB)',
 'Two H-bridge circuits allow bidirectional current flow to drive motors in both directions. ENA/ENB PWM pins control speed via duty cycle.',
 'Channels: 2 DC or 1 stepper\nLogic voltage: 5V\nMotor voltage: 5–46V\nCurrent: 2A per channel\nPeak: 3A',
 'DC motor robots, conveyor belts, servo alternatives, CNC machines',
 'IN1,IN2 → MCU GPIO (motor A direction)\nIN3,IN4 → MCU GPIO (motor B direction)\nENA,ENB → PWM pins\nVS → Motor power supply (7–12V)',
 'Set IN1=HIGH, IN2=LOW for forward. IN1=LOW, IN2=HIGH for reverse. analogWrite(ENA, 200) for 78% speed.',
 NULL,
 'https://www.youtube.com/watch?v=dyjo_ggEtVU',
 'https://www.amazon.in/s?k=l298n+motor+driver'),

('Relay Module (5V, 1-Channel)',
 'Actuator',
 'Allows microcontrollers to switch high-voltage AC/DC loads (lights, fans, appliances) using a low-voltage digital signal.',
 'Beginner', '5V DC (coil) / Up to 250V AC load', 'Digital (active LOW)',
 'Electromagnetic relay: MCU LOW signal energises the coil, creating a magnetic field that closes the normally-open contact, completing the load circuit.',
 'Trigger: Active LOW (some active HIGH)\nCoil: 5V, ~70mA\nContact: 10A @ 250V AC / 10A @ 30V DC\nOptocoupler isolated input',
 'Home automation, smart switches, remote appliance control, irrigation systems',
 'VCC → 5V, GND → GND, IN → MCU GPIO. Connect load to COM and NO (Normally Open) terminals.',
 'digitalWrite(RELAY_PIN, LOW) to activate (switch ON load). HIGH to deactivate. Handle AC wiring with caution!',
 NULL,
 'https://www.youtube.com/watch?v=GykA_7QmoXE',
 'https://www.amazon.in/s?k=relay+module+5v');

-- ── Sample Projects ───────────────────────────────────────────
INSERT IGNORE INTO projects
  (name, description, difficulty, estimated_cost, estimated_time,
   category, objective, components_required, expected_output,
   step_by_step, source_code, youtube_url)
VALUES

('Smart Temperature Monitor',
 'Build a real-time temperature and humidity monitoring system using DHT11 and Arduino that displays data on an LCD and sends alerts when thresholds are exceeded.',
 'Beginner', '₹400–600', '2–3 hours',
 'Home Automation',
 'Create a standalone device that continuously monitors room temperature and humidity, displays readings on a 16x2 LCD, and blinks an LED warning when temperature exceeds 35°C.',
 'Arduino Uno, DHT11 Sensor, 16x2 LCD (I2C), LED, 220Ω Resistor, Breadboard, Jumper Wires',
 'LCD shows live temperature and humidity readings. LED blinks when temp > 35°C. Serial monitor logs data every second.',
 '1. Connect DHT11 data pin to Arduino D2 with 10kΩ pull-up\n2. Wire I2C LCD: SDA→A4, SCL→A5, VCC→5V, GND→GND\n3. Connect LED with 220Ω resistor to D13\n4. Upload the sketch\n5. Open Serial Monitor at 9600 baud\n6. Verify LCD shows readings and LED activates above threshold',
 '#include <DHT.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

#define DHT_PIN 2
#define DHT_TYPE DHT11
#define LED_PIN 13
#define TEMP_THRESHOLD 35

DHT dht(DHT_PIN, DHT_TYPE);
LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  Serial.begin(9600);
  dht.begin();
  lcd.init();
  lcd.backlight();
  pinMode(LED_PIN, OUTPUT);
  lcd.setCursor(0, 0);
  lcd.print("IoT Temp Monitor");
  delay(2000);
}

void loop() {
  float temp = dht.readTemperature();
  float hum  = dht.readHumidity();

  if (isnan(temp) || isnan(hum)) {
    Serial.println("Sensor error!");
    return;
  }

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Temp: "); lcd.print(temp); lcd.print("C");
  lcd.setCursor(0, 1);
  lcd.print("Hum:  "); lcd.print(hum);  lcd.print("%");

  Serial.print("Temp: "); Serial.print(temp);
  Serial.print("C  Hum: "); Serial.println(hum);

  digitalWrite(LED_PIN, temp > TEMP_THRESHOLD ? HIGH : LOW);
  delay(1000);
}',
 'https://www.youtube.com/watch?v=OogldLc9uYc'),

('Ultrasonic Distance Alarm',
 'A proximity alarm system using HC-SR04 ultrasonic sensor and a buzzer. Triggers an alarm when an object comes within a set distance.',
 'Beginner', '₹250–400', '1–2 hours',
 'Security',
 'Measure distance using sound waves and alert via buzzer and LED when any object enters within 20cm range. Display distance on Serial Monitor.',
 'Arduino Uno, HC-SR04 Ultrasonic Sensor, Buzzer, LED, 220Ω Resistor, Breadboard, Jumper Wires',
 'Distance printed to serial monitor in real-time. Buzzer and LED activate when distance drops below 20cm threshold.',
 '1. Wire HC-SR04: VCC→5V, GND→GND, Trig→D9, Echo→D10\n2. Connect buzzer positive to D8, negative to GND\n3. Connect LED with 220Ω resistor to D13\n4. Upload sketch\n5. Test by moving hand in front of sensor',
 '#define TRIG_PIN 9
#define ECHO_PIN 10
#define BUZZER   8
#define LED      13
#define THRESHOLD 20  // cm

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(BUZZER, OUTPUT);
  pinMode(LED, OUTPUT);
}

long getDistance() {
  digitalWrite(TRIG_PIN, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH);
  return duration * 0.034 / 2;
}

void loop() {
  long dist = getDistance();
  Serial.print("Distance: "); Serial.print(dist); Serial.println(" cm");

  if (dist < THRESHOLD && dist > 0) {
    digitalWrite(LED, HIGH);
    tone(BUZZER, 1000, 200);
  } else {
    digitalWrite(LED, LOW);
    noTone(BUZZER);
  }
  delay(100);
}',
 'https://www.youtube.com/watch?v=ZejQOX69K5M'),

('Smart Home Light Control via Wi-Fi',
 'Control a relay (lights/fan) remotely over Wi-Fi using NodeMCU ESP8266 and a simple web interface served from the MCU itself.',
 'Intermediate', '₹600–900', '3–5 hours',
 'Home Automation',
 'Host a mini web server on ESP8266 that lets any device on the same Wi-Fi network toggle a relay-controlled appliance via a browser button.',
 'NodeMCU ESP8266, 5V Relay Module, Jumper Wires, 5V Power Supply, Appliance (fan/lamp)',
 'Web page accessible at ESP8266''s IP address. Clicking the button on the page toggles the relay/appliance ON or OFF. Status reflected live on the page.',
 '1. Install ESP8266 board in Arduino IDE (Board Manager)\n2. Connect relay IN to NodeMCU D1, VCC to 5V (VIN), GND to GND\n3. Update ssid and password in the sketch\n4. Upload sketch and note the IP from Serial Monitor\n5. Open browser on same network and navigate to that IP\n6. Test toggle button',
 '#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

const char* ssid     = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

#define RELAY_PIN D1
ESP8266WebServer server(80);
bool relayState = false;

String buildPage() {
  String html = "<!DOCTYPE html><html><head><title>Smart Light</title>";
  html += "<style>body{font-family:sans-serif;text-align:center;background:#1a1a2e;color:#eee;}";
  html += "button{padding:20px 40px;font-size:1.2rem;border:none;border-radius:10px;cursor:pointer;}";
  html += ".on{background:#4fd1c7;color:#000;}.off{background:#fc8181;color:#fff;}</style></head><body>";
  html += "<h1>⚡ Smart Light Control</h1>";
  html += "<p>Status: <strong>" + String(relayState ? "ON" : "OFF") + "</strong></p>";
  html += "<form action='/toggle' method='POST'>";
  html += "<button class='" + String(relayState ? "on" : "off") + "' type=''submit''>";
  html += relayState ? "Turn OFF" : "Turn ON";
  html += "</button></form></body></html>";
  return html;
}

void handleRoot() { server.send(200, "text/html", buildPage()); }
void handleToggle() {
  relayState = !relayState;
  digitalWrite(RELAY_PIN, relayState ? LOW : HIGH); // Active LOW relay
  server.sendHeader("Location", "/");
  server.send(302, "text/plain", "");
}

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, HIGH); // Start OFF
  WiFi.begin(ssid, password);
  Serial.print("Connecting");
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.println("\nConnected! IP: " + WiFi.localIP().toString());
  server.on("/", handleRoot);
  server.on("/toggle", HTTP_POST, handleToggle);
  server.begin();
}

void loop() { server.handleClient(); }',
 'https://www.youtube.com/watch?v=G6CqvhXpBKM');
