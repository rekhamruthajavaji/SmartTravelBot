const db = require("../database/db");


function getHistory(userId, callback){


    const sql = `
    SELECT destination, days, budget, created_at
    FROM trips
    WHERE user_id=?
    ORDER BY created_at DESC
    LIMIT 5
    `;


    db.query(
        sql,
        [userId],
        (err,result)=>{

            if(err){
                console.log(err);
                callback([]);
                return;
            }


            callback(result);

        }
    );


}


module.exports = getHistory;