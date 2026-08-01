function formatTrip(trip){

    let message = "";


    message += `🌍 ${trip.destination} Travel Plan\n\n`;

    message += `📅 Duration: ${trip.days}\n`;
    message += `💰 Budget: ${trip.budget}\n\n`;



    // Transport section
    if(trip.transport && trip.transport.length > 0){

        message += "🚆 Transport:\n";

        trip.transport.forEach(item=>{


            if(typeof item === "object"){

                message += `• ${item.mode || ""}`;


                if(item.from){
                    message += ` from ${item.from}`;
                }


                if(item.to){
                    message += ` to ${item.to}`;
                }


                message += "\n";


            }
            else{

                message += `• ${item}\n`;

            }


        });


        message += "\n";

    }



    message += "━━━━━━━━━━━━━━\n\n";



    // Itinerary section
    if(trip.itinerary && trip.itinerary.length > 0){


        trip.itinerary.forEach(day=>{


            message += `🌅 ${day.day}: ${day.title}\n\n`;



            // Places

            message += "📍 Places:\n";


            if(day.places && day.places.length > 0){


                day.places.forEach(place=>{

                    message += `• ${place}\n`;

                });


            }
            else{

                message += "• No places available\n";

            }




            // Activities

            message += "\n🎯 Activities:\n";


            if(day.activities && day.activities.length > 0){


                day.activities.forEach(activity=>{

                    message += `• ${activity}\n`;

                });


            }
            else{

                message += "• No activities available\n";

            }





            // Food

            message += "\n🍜 Food:\n";


            if(day.food && day.food.length > 0){


                day.food.forEach(food=>{

                    message += `• ${food}\n`;

                });


            }
            else{

                message += "• No food recommendations available\n";

            }



            message += "\n━━━━━━━━━━━━━━\n\n";


        });


    }
    else{

        message += "No itinerary available\n";

    }



    return message;

}


module.exports = formatTrip;