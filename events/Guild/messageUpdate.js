const { EmbedBuilder } = require("discord.js");
const client = require("../../index");
const c = require("../../config/config.js");
const moment = require('moment');

module.exports = {
  name: "messageUpdate"
};

client.on('messageUpdate', async (oldMessage, newMessage) => {
  try {
    const channel = newMessage.channel;
    const editedBy = newMessage.author;
    const oldTS = moment(oldMessage.createdTimestamp).tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm:ss z');
    const newTS = moment(newMessage.editedTimestamp).tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm:ss z');
    const originalMessageEmbed = new EmbedBuilder()
      .setTitle('Original Message')
      .setColor('#007E33')
      .setDescription(`${oldMessage.content}`)
      .addFields(
        {name: "Channel:", value: `#${channel.name}`, inline: true},
        {name: "Created Timestamp:", value: `${oldTS}`, inline: true},
      )
    
    const editedMessageEmbed = new EmbedBuilder()
      .setTitle('Edited Message')
      .setColor('#FFBB33')
      .setDescription(`${newMessage.content}`)
      .addFields(
        {name: "Message Link:", value: `${newMessage.url}`, inline: true},
        {name: "Edit Timestamp:", value: `${newTS}`, inline: true},
      )
        
    const admchannel = oldMessage.guild.channels.cache.get(c.Administration.BotLogChannel);
    if (oldMessage.author) {
      admchannel.send({ content: `<@${oldMessage.author.id}> edited their message. I have logged the action below.`, embeds: [originalMessageEmbed, editedMessageEmbed] });
    } else {
      admchannel.send({ content: `A message was edited on the server. However, I cannot access the ID for the author. I have logged the action below.`, embeds: [originalMessageEmbed, editedMessageEmbed] });
      console.error('Error: oldMessage.author is null or undefined.');
    }

  } catch (error) {
    console.error('Error in messageUpdate event:', error);
  }
});
 