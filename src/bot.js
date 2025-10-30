// src/bot.js

// I'm using dotenv to load my environment variables (tokens) from the .env file
require('dotenv').config(); 
// I need the App class from the Bolt framework to build my bot
const { App } = require('@slack/bolt');

// I'm initializing my Slack App instance.
// I'm passing my secret tokens from the environment variables for security.
const app = new App({
  token: process.env.SLACK_BOT_TOKEN, // My Bot Token
  signingSecret: process.env.SLACK_SIGNING_SECRET, // My App's Signing Secret
  // I'm telling the app to listen on port 3000
  port: process.env.PORT || 3000
});

// --- Command Listener (/hello) ---

// I'm setting up a listener for the custom command "/hello".
// The 'say' function is a utility provided by Bolt to easily send a message 
// back to the channel where the command was used.
app.command('/hello', async ({ command, ack, say }) => {
  // Acknowledge the command request. Bolt requires this within 3 seconds.
  await ack(); 
  
  // I'm sending a greeting message back to the channel.
  await say(`Hello there, <@${command.user_id}>! I'm your new bot.`);
  console.log(`⚡️ /hello command received from user: ${command.user_name}`);
});

// --- Message Listener (Log all messages) ---

// I'm listening for any 'message' event in a channel the bot is in.
// 'message' is the core event for new messages. The 'context' contains info 
// about the message (like the text and who sent it).
app.message(/.*/, async ({ message, context }) => {
  // I only want to log messages that aren't from a bot (including myself)
  if (message.subtype !== 'bot_message' && !message.bot_id) {
    // Logging the message text to my console
    console.log(`📝 Message received in #${context.channel_name} from user ${message.user}: ${message.text}`);
    
    // Optional: I could add a simple acknowledgment here if I wanted the bot 
    // to reply to every message, but for logging, I'll keep it silent.
    // await say('Thanks for the message!'); 
  }
});

// --- Start the App ---

// I'm defining an asynchronous function to start the app.
(async () => {
  try {
    // I'm starting the Bolt app server.
    await app.start();
    console.log(`🎉 Bolt app is running! Listening on port ${process.env.PORT || 3000}`);
  } catch (error) {
    // I'm logging any errors that prevent the app from starting.
    console.error('❌ Failed to start the Bolt app:', error);
    process.exit(1);
  }
})();