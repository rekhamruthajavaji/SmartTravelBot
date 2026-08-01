const db = require("../database/db");


function saveReminder(userId, message, date){


    const sql = `
    INSERT INTO reminders
    (user_id,message,reminder_date)
    VALUES(?,?,?)
    `;


    db.query(
        sql,
        [
            userId,
            message,
            date
        ],
        (err,result)=>{

            if(err){

                console.log(
                    "Reminder Save Error:",
                    err
                );

            }
            else{

                console.log(
                    "Reminder Saved ✅"
                );

            }

        }
    );

}


module.exports = saveReminder;