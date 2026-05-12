import requests
import json
import time
import random

# Configuration
API_URL = "http://localhost:5000/api/v1/violations"
LOCATIONS = ["Main Square", "North Street", "East Avenue", "West Highway"]
VIOLATION_TYPES = ["HELMET_VIOLATION", "TRIPLE_RIDING", "SIGNAL_JUMPING", "WRONG_SIDE"]

def send_detection(violation_data):
    """
    Sends detected violation data to the Node.js backend
    """
    try:
        response = requests.post(API_URL, json=violation_data)
        if response.status_code == 201:
            print(f"Successfully sent detection: {violation_data['type']} for {violation_data['vehicleNumber']}")
        else:
            print(f"Failed to send detection. Status code: {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"Error connecting to backend: {e}")

def simulate_detections():
    """
    Simulates YOLO detection data being sent to the backend
    """
    print("Starting TRVIS AI Detection Simulator...")
    
    while True:
        # Mock detection data
        detection = {
            "type": random.choice(VIOLATION_TYPES),
            "vehicleNumber": f"ABC-{random.randint(1000, 9999)}",
            "location": random.choice(LOCATIONS),
            "confidenceScore": round(random.uniform(0.75, 0.99), 2),
            "mediaUrl": "https://storage.trvis.com/detections/sample.jpg",
            "timestamp": time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
        }
        
        send_detection(detection)
        
        # Wait for next detection (simulate real-time)
        time.sleep(random.randint(5, 15))

if __name__ == "__main__":
    simulate_detections()
