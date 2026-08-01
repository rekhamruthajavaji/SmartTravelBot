const db = require("../database/db");


function saveTrip(userId, trip) {

    const sql = `
    INSERT INTO trips
    (
        user_id,
        destination,
        days,
        budget,
        preferences,
        itinerary
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            userId,
            trip.destination,
            trip.days,
            trip.budget,
            JSON.stringify(trip.preferences),
            JSON.stringify(trip.itinerary)
        ],
        (err, result) => {

            if (err) {
                console.log("Save Error:", err.message);
            }
            else {
                console.log("Trip Saved ✅");
            }

        }
    );

}


module.exports = saveTrip;