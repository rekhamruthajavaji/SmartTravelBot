const TelegramBot = require("node-telegram-bot-api").default;

const generateTrip = require("../services/aiService");
const saveTrip = require("../services/tripService");
const formatTrip = require("../utils/formatter");

const setBot = require("../cron/reminderCron");

const saveReminder = require("../services/reminderService");
const reminderAI = require("../services/reminderAIService");

const getHistory = require("../services/tripHistoryService");


require("dotenv").config();



const token = process.env.TELEGRAM_BOT_TOKEN;



const bot = new TelegramBot(token, {
    polling: true
});



// Start reminder cron

setBot(bot);



console.log("Smart Travel Bot Running 🚀");





bot.on("message", async (msg) => {



    const chatId = msg.chat.id;

    const userMessage = msg.text;



    console.log("User Request:", userMessage);






    // ============================
    // START COMMAND
    // ============================


    if(userMessage === "/start"){


        bot.sendMessage(
            chatId,

`👋 Welcome to Smart Travel Planner Bot!

I can create personalized travel plans and reminders.

Examples:

✈️ Plan a 5 day trip for Japan

✈️ Plan a budget trip for Paris

🔔 /remind Book Japan flight tomorrow 10 AM

📚 /history View previous trips`
        );


        return;

    }







    // Ignore empty messages

    if(!userMessage){

        return;

    }







    // ============================
    // REMINDER FEATURE
    // ============================


    if(userMessage.startsWith("/remind")){



        const reminderText =
        userMessage.replace("/remind","").trim();





        if(!reminderText){


            bot.sendMessage(
                chatId,

`❌ Please enter reminder details.

Example:

/remind Book Japan flight tomorrow 10 AM`
            );


            return;

        }





        try{


            // AI extracts message and date

            const reminder = await reminderAI(reminderText);





            // Save reminder

            saveReminder(
                chatId,
                reminder.message,
                reminder.date
            );





            bot.sendMessage(
                chatId,

`🔔 Reminder Created Successfully


📝 ${reminder.message}


⏰ ${reminder.date}`
            );



        }
        catch(error){


            console.log(
                "Reminder Error:",
                error.message
            );



            bot.sendMessage(
                chatId,
                "❌ Could not create reminder"
            );


        }



        return;


    }









    // ============================
    // TRIP HISTORY FEATURE
    // ============================


    if(userMessage === "/history"){



        getHistory(chatId,(trips)=>{



            if(trips.length === 0){


                bot.sendMessage(
                    chatId,
                    "📭 No previous trips found"
                );


                return;

            }





            let message =
            "📚 Your Trip History\n\n";





            trips.forEach((trip,index)=>{



                message +=

`${index + 1}. 🌍 ${trip.destination}

📅 Days: ${trip.days}

💰 Budget: ${trip.budget}


━━━━━━━━━━━━━━


`;



            });






            bot.sendMessage(
                chatId,
                message
            );



        });




        return;


    }









    // ============================
    // AI TRIP GENERATION
    // ============================



    bot.sendMessage(
        chatId,
        "✈️ Planning your trip... Please wait!"
    );







    try{



        // Generate trip using Groq AI

        const result = await generateTrip(userMessage);





        // Convert JSON string to object

        const trip = JSON.parse(result);







        // Save trip into MySQL

        saveTrip(
            chatId,
            trip
        );







        // Format message for Telegram

        const formattedMessage =
        formatTrip(trip);







        // Send response

        bot.sendMessage(
            chatId,
            formattedMessage
        );




    }

    catch(error){



        console.log(
            "AI Error:",
            error.message
        );



        bot.sendMessage(
            chatId,
            "❌ Sorry, I could not plan your trip. Please try again."
        );


    }



});