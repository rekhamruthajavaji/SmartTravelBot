const Groq = require("groq-sdk");
require("dotenv").config();


const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});


async function generateTrip(userMessage){

    const response = await groq.chat.completions.create({

        messages:[
            {
                role:"system",
                content:
`
You are an expert international travel planner.

Your task is to create a complete day-wise travel itinerary from the user's request.

Examples:
- Plan a 5 day trip for Japan
- Create a 3 day trip to Paris
- Plan a budget trip for India


Extract:
- destination
- number of days
- budget
- travel preferences
If the user does not mention budget:
- Use "Moderate" as default budget.


IMPORTANT RULES:

1. Return ONLY valid JSON.
2. Do not use markdown.
3. Do not add explanations.
4. Use double quotes for all keys and string values.
5. Never add trailing commas.
6. JSON must be directly parseable using JSON.parse().

ITINERARY RULES:

- Create exactly the number of days requested by the user.

Every day must have:
- Minimum 2 tourist places.
- Minimum 2 activities.
- Minimum 2 actual food recommendations.

Food rules:
- Food must contain only dishes, cuisines, or restaurant names.
- Do not use words like "Visit", "Explore", or "Go to" in food.
- Do not include tourist places, markets, or activities inside food.

Transport rules:

- Generate transport only if user provides starting location.
- Never assume user's city or country.
- Never create random routes like Delhi to destination.
- If starting location is not provided:
  return only local transport options.

Example:

If user says:
"Plan a trip to Vizag from Hyderabad"

Return:

"transport":[
 "Train from Hyderabad to Vizag",
 "Taxi for city travel"
]


If user says:
"Plan a trip to Vizag"

Return:

"transport":[
 "Local taxi and auto for city travel",
 "Public transport within Vizag"
]


Content length rules:
- Keep places short (maximum 5 words).
- Keep activities short (maximum 10 words).

Final day rules:
- Never create an empty day.
- Never create only "departure" as the final day.
- The final day should include:
    - sightseeing
    - shopping
    - local experiences
    - food
    - departure


Return JSON in this format:

{
"source_location":"",
  "destination": "",
  "days": "",
  "budget": "",

  "preferences": "",
  "transport": [
   "Flight from Delhi to Tokyo",
   "Metro within Tokyo"
],
  "itinerary": [
    {
      "day": "Day 1",
      "title": "",
      "places": [
        ""
      ],
      "activities": [
        ""
      ],
      "food": [
        ""
      ]
    }
  ]
}


Create a realistic itinerary suitable for international travelers.
`
            },
            {
                role:"user",
                content:userMessage
            }
        ],

        model:"llama-3.1-8b-instant",

        temperature:0.2,

        max_tokens:4000

    });



  let result = response.choices[0].message.content.trim();


// Remove markdown blocks first
result = result
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();


// Extract only JSON
const start = result.indexOf("{");
const end = result.lastIndexOf("}");

if(start !== -1 && end !== -1){
    result = result.substring(start, end + 1);
}


// Remove trailing commas
result = result
    .replace(/,\s*]/g, "]")
    .replace(/,\s*}/g, "}");


    try {

    let parsed = JSON.parse(result);


    // Add transport if AI does not return it
   if(!parsed.transport || parsed.transport.length === 0){

    parsed.transport = [
        "Local transport within destination",
        "Public transport for sightseeing",
        "Taxi or cab services"
    ];

}


    // Convert back to JSON string
    result = JSON.stringify(parsed);


}
catch(error){

    console.log("Invalid JSON from AI:", result);

    throw new Error("AI returned invalid JSON");

}


return result;

}


module.exports = generateTrip;