import requests
import csv
from datetime import datetime

# 1. Ingest: Fetch data from OpenWeatherMap API
API_KEY = "YOUR_API_KEY"  # Replace with your OpenWeatherMap API key
CITY = "Kampala"
URL = f"https://api.openweathermap.org/data/2.5/weather?q={CITY}&appid={API_KEY}"

response = requests.get(URL)
data = response.json()

# 2. Clean: Remove if temperature is missing
if "main" not in data or "temp" not in data["main"]:
    print("Temperature data missing!")
    exit()

# 3. Transform: Convert temperature from Kelvin to Celsius
temp_kelvin = data["main"]["temp"]
temp_celsius = temp_kelvin - 273.15

# 4. Store: Save to CSV file
row = {
    "city": CITY,
    "date": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    "temperature_celsius": round(temp_celsius, 2)
}

csv_file = "weather_data.csv"
fieldnames = ["city", "date", "temperature_celsius"]

# Write header if file is new, else append
try:
    with open(csv_file, "x", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerow(row)
except FileExistsError:
    with open(csv_file, "a", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writerow(row)

print("Weather data saved:", row) 