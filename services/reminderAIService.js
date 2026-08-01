const Groq = require("groq-sdk");
require("dotenv").config();


const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});



async function extractReminder(userMessage){


    const response = await groq.chat.completions.create({

        messages:[
            {
                role:"system",

                content:
`
You are a reminder assistant.

Extract reminder message and date/time from user input.

Return ONLY JSON.

Format:

{
 "message":"",
 "date":"YYYY-MM-DD HH:mm:ss"
}


Example:

User:
Book Japan flight tomorrow 10 AM


Output:

{
 "message":"Book Japan flight",
 "date":"2026-08-02 10:00:00"
}

If time is not mentioned, set reminder time as 1 hour from now.
`
            },


            {
                role:"user",
                content:userMessage
            }

        ],


        model:"llama-3.1-8b-instant",

        temperature:0.2

    });



    let result=response.choices[0].message.content;


    result=result
    .replace(/```json/g,"")
    .replace(/```/g,"")
    .trim();



    return JSON.parse(result);


}



module.exports=extractReminder;