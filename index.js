/* ZipBot v9.4 with MySQL support by Zipper#9357
███████╗██╗██████╗ ██████╗  ██████╗ ████████╗
╚══███╔╝██║██╔══██╗██╔══██╗██╔═══██╗╚══██╔══╝
  ███╔╝ ██║██████╔╝██████╔╝██║   ██║   ██║   
 ███╔╝  ██║██╔═══╝ ██╔══██╗██║   ██║   ██║   
███████╗██║██║     ██████╔╝╚██████╔╝   ██║   
╚══════╝╚═╝╚═╝     ╚═════╝  ╚═════╝    ╚═╝                                                           
*/


const { Client, Partials, Collection, GatewayIntentBits } = require('discord.js');
const config = require('./config/config');
const credentials = require('./config/google/credentials.json');
const colors = require("colors");
const expressApp = require('./webhook/webhook');

// Creating a new client:
const client = new Client({
  intents: [
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildEmojisAndStickers,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildPresences,
  ],
  partials: [
    Partials.Channel,
    Partials.Message,
    Partials.User,
    Partials.GuildMember,
    Partials.Reaction
  ],
  presence: {
    activities: [{
      name: config.Bot.StatusMessage,
      type: config.Bot.Type
    }],
    status: config.Bot.Status
  }
});

// Host the bot:
require('http').createServer((req, res) => res.end('Ready.')).listen(config.Bot.RuntimePort);

// Handler:
client.prefix_commands = new Collection();
client.slash_commands = new Collection();
client.user_commands = new Collection();
client.message_commands = new Collection();
client.modals = new Collection();
client.events = new Collection();

module.exports = client;

["prefix", "application_commands", "modals", "events"].forEach((file) => {
  require(`./handlers/${file}`)(client, config);
});


// Start the Express server
const PORT = process.env.PORT || 5050;
expressApp.listen(PORT, () => {
  console.log(`Webhook Data Interception server is listening on port ${PORT}`);
});

// Get the bot token:
var BotToken;
if (config.ActiveRuntime == "prod") { BotToken = config.Client.Production.TOKEN }
if (config.ActiveRuntime == "dev") { BotToken = config.Client.Development.TOKEN }
if (!BotToken) {
  console.warn("[FATAL] Please set your bot token in  ./src/config/config.js.");
  return process.exit();
};

// Login to the bot:
client.login(BotToken)
  .catch((err) => {
    console.error("[FATAL] Something went wrong while connecting to your bot...");
    console.error("[FATAL] Error from Discord API:" + err);
    return process.exit();
  });

// Handle errors:
process.on('unhandledRejection', async (err, promise) => {
  console.error(`[ANTI-CRASH] Unhandled Rejection: ${err}`.red);
  console.error(promise);
});