require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');
const cron = require('node-cron');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);

  // Runs every 24 hours
  cron.schedule('0 0 * * *', async () => {
    const channel = await client.channels.fetch(CHANNEL_ID);
    if (!channel) return;

    let messages;
    do {
      messages = await channel.messages.fetch({ limit: 100 });
      await channel.bulkDelete(messages, true);
    } while (messages.size >= 2);

    console.log("Channel purged.");
  });
});

client.login(TOKEN);