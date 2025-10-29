import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();
var client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendSMS() {
  try {
    const message = await client.messages.create({
      body: "Hello from Node.js using Twilio! 🚀",
      from: process.env.TWILIO_PHONE_NUMBER,
      to: "+923159562983", // Replace with your verified number
    });

    console.log("✅ Message sent successfully!");
    console.log(`SID: ${message.sid}`);
  } catch (error) {
    console.error("❌ Error sending SMS:", error);
  }
}

sendSMS();

