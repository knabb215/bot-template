const client = require("../../index");
const colors = require("colors");
const config = require("../../config/config");
const reset = require("../Guild/messageCreate");

module.exports = {
  name: "ready.js"
};

client.once('ready', async () => {
  console.log("\n" + `[READY]`.bgGreen.black + ` ${client.user.tag} is up and ready to go.`.brightGreen);
  if (config.ActiveRuntime == "dev") { 
    console.log(`⚠️ [Developer Mode] I am running in developer mode. My console logs will have more details on all actions that occur.`.bgYellow.black) 
    console.log(`🌐 [Invite URL] Here is my developer mode invite url: https://discord.com/oauth2/authorize?client_id=${config.Client.Development.ID}&scope=bot&permissions=8`)
  }
  if (config.ActiveRuntime == "prod") { 
    console.log(`✅ [Production Mode] I am running in production mode. My console logs will only have core information about actions that occur.`.bgGreen.black) 
    console.log(`🌐 [Invite URL] Here is my production mode invite url: https://discord.com/oauth2/authorize?client_id=${config.Client.Production.ID}&scope=bot&permissions=8`)
  }

})