const { EmbedBuilder } = require("discord.js"); 

module.exports = {
  config: {
    name: "administrators",
    description: "Reveals a list of bot administrators.",
    usage: "administrators",
  },
  permissions: ['SendMessages'], // Since the "owner" is TRUE, then we can set the permissions to 'sendMessages'.
  owner: true,
  run: async (client, message, args, prefix, config, db) => {
    
    const ownersID = config.Users.OWNERS;
    if (!ownersID) return;
    
    const ownersARRAY = [];
    
    ownersID.forEach(Owner => {
      const fetchedOWNER = message.guild.members.cache.get(Owner);
      if (!fetchedOWNER) ownersARRAY.push("\n• *Unknown User#0000*");
      ownersARRAY.push(`${fetchedOWNER}`);
    });

    message.reply({ embeds: [
      new EmbedBuilder()
        .setTitle("Administrators")
        .setDescription(`Bot administrators may run administrative commands. Administrative commands rely on an internal permissions system and do not respect Discord role and server permissions. \n\n**Bot Administrators**: \n• ${ownersARRAY.join(", ")}`)
        .setFooter({text: `Administrative command issued by: ${message.author.username}`})
        .setColor("Gold")
    ] })
    
  },
};