const cron = require("node-cron");
const db = require("../database/db");


let bot = null;


// Receive telegram bot instance
function setBot(telegramBot){

    bot = telegramBot;

    console.log("Reminder Cron Connected ✅");

}



cron.schedule("* * * * *", ()=>{


    console.log("Checking reminders...");


    const sql = `
    SELECT * FROM reminders
    WHERE reminder_date <= NOW()
    AND status='PENDING'
    `;



    db.query(sql,(err,results)=>{


        if(err){

            console.log("Reminder Check Error:",err);
            return;

        }



        results.forEach(reminder=>{


            console.log(
                "Reminder Found:",
                reminder.message
            );



            if(bot){


                bot.sendMessage(
                    reminder.user_id,
                    "🔔 Reminder:\n\n" + reminder.message
                );


            }



            db.query(
                `
                UPDATE reminders
                SET status='SENT'
                WHERE id=?
                `,
                [
                    reminder.id
                ]
            );



        });


    });



});



module.exports = setBot;