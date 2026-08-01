const db = require("../database/db");


function getTripById(tripId, callback){


    const sql = `
    SELECT * FROM trips
    WHERE id = ?
    `;


    db.query(
        sql,
        [tripId],
        (err,result)=>{


            if(err){

                console.log(
                    "Trip Fetch Error:",
                    err
                );

                callback(null);

            }
            else{

                callback(result[0]);

            }


        }
    );

}


module.exports = getTripById;