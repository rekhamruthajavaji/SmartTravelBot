# Smart Travel Planner Bot

## Project Overview

Smart Travel Planner Bot is an AI-powered Telegram chatbot that helps users generate personalized travel itineraries based on their destination, budget, duration, and travel preferences. The bot uses Natural Language Processing (NLP) to understand user requests and provides customized travel plans.

---

## Features

- AI-generated personalized travel itineraries
- Telegram chatbot interface
- Natural language user interaction
- Budget-based travel recommendations
- Destination and duration planning
- Stores trip details in MySQL
- Scheduled travel reminders
- User-friendly conversational experience

---

## Technologies Used

- Node.js
- JavaScript
- Telegram Bot API
- Groq AI API (LLM)
- MySQL
- node-cron
- dotenv

---

## Project Structure

```
SmartTravelPlannerBot/
│
├── bot/
├── database/
├── services/
├── utils/
├── .env
├── package.json
├── index.js
└── README.md
```

---

## How It Works

1. User starts the Telegram bot.
2. User enters travel details such as:
   - Destination
   - Number of days
   - Budget
   - Travel preferences
3. The bot sends the request to the AI model.
4. AI generates a personalized itinerary.
5. Trip details are stored in MySQL.
6. Reminder notifications are sent before the trip.

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/SmartTravelPlannerBot.git
```

### Install dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file.

Example:

```env
BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
GROQ_API_KEY=YOUR_GROQ_API_KEY
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=smart_travel_planner
```

### Run the application

```bash
node index.js
```

---

## Future Enhancements

- Hotel recommendations
- Flight suggestions
- Google Maps integration
- Weather forecast
- Multi-language support
- Voice-based travel planning

---

## Team Size

Individual

---

## My Contribution

- Developed the Telegram chatbot using Node.js.
- Integrated the Groq AI API for itinerary generation.
- Designed the MySQL database to store trip details.
- Implemented automated travel reminders using node-cron.
- Managed project development using Git and GitHub.

---

## License

This project is developed for educational and learning purposes.
