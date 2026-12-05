# 🌦️ Weather App

A simple and responsive Weather Application built using **HTML, CSS, and JavaScript** that allows users to check real-time weather information for different cities around the world.

The application uses the **OpenWeatherMap API** to fetch weather data and display important weather details such as temperature, humidity, and wind speed.

## 🚀 Features

- 🌍 Search weather information by city name.
- 🌡️ Display current temperature in Celsius.
- 💧 Show humidity percentage.
- 💨 Display wind speed.
- 🔍 Search functionality using a button.
- 🌐 Fetch real-time weather data using OpenWeatherMap API.
- 📱 Simple and user-friendly interface.

## 🛠️ Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling and layout.
- **JavaScript** – Application logic and API integration.
- **OpenWeatherMap API** – Fetching real-time weather information.

## 📂 Project Structure

```text
Weather-App/
│
├── index.html
├── style.css
├── new.js
│
└── images/
    ├── search.png
    ├── rain.png
    ├── humidity.png
    └── wind.png
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Weather-App.git
```

### 2. Navigate to the Project Folder

```bash
cd Weather-App
```

### 3. Get Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api).
2. Create a free account.
3. Generate your API key.
4. Copy the API key.

### 4. Configure the API Key

Open `new.js` and replace the API key with your own:

```javascript
const apiKey = "YOUR_API_KEY";
```

### 5. Run the Application

Open `index.html` in your browser or use the Live Server extension in VS Code.

## 🔑 API Integration

This project uses the OpenWeatherMap Current Weather Data API.

**API Endpoint:**

```text
https://api.openweathermap.org/data/2.5/weather
```

The application retrieves the following information:

| Parameter | Description |
|---|---|
| `name` | City name |
| `main.temp` | Current temperature |
| `main.humidity` | Humidity percentage |
| `wind.speed` | Wind speed |

Temperature is displayed in Celsius using the `units=metric` parameter.

## 📸 How It Works

1. Enter a city name in the search box.
2. Click the search button.
3. JavaScript sends a request to the OpenWeatherMap API.
4. The API returns weather information in JSON format.
5. The application displays the temperature, humidity, and wind speed.

## 🔮 Future Improvements

- Add weather information for the user's current location.
- Display different weather icons based on weather conditions.
- Add a 5-day weather forecast.
- Improve error handling for invalid city names.
- Make the application fully responsive across different devices.
- Add loading animations while fetching weather data.

## 👨‍💻 Author

**Sourodip Mahato**

- GitHub: [Your GitHub Profile](https://github.com/your-username)
- LinkedIn: [Sourodip Mahato](https://www.linkedin.com/in/sourodipmahato/)

## 📜 License

This project is open-source and available under the [MIT License](https://opensource.org/license/mit).
