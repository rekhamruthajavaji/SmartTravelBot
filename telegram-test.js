require("dotenv").config();
const https = require("https");

const token = process.env.TELEGRAM_BOT_TOKEN;

const url = `https://api.telegram.org/bot${token}/getMe`;

https.get(url, (res) => {
    console.log("Status Code:", res.statusCode);

    let data = "";

    res.on("data", (chunk) => {
        data += chunk;
    });

    res.on("end", () => {
        console.log(data);
    });

}).on("error", (err) => {
    console.log("Error:", err.message);
});