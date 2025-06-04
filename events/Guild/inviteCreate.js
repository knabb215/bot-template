const { EmbedBuilder } = require("discord.js");
const client = require("../../index");
const c = require("../../config/config.js");
const mysql = require('mysql2/promise');
const moment = require('moment');

const dbConfig = {
    host: c.Database.Host,
    user: c.Database.Username,
    password: c.Database.Password,
    database: c.Database.Database
};

module.exports = {
  name: "inviteCreate"
};

client.on('inviteCreate', async (invite) => {
  try {
    // Get information about the invite
    const inviteCode = invite.code;
    const createdTimestamp = invite.createdTimestamp;
    const expiresIn = invite.expiresTimestamp - createdTimestamp;
    const inviter = invite.inviter ? invite.inviter.username : 'Unknown User';
    const maxUses = invite.maxUses || 'Unlimited';
    const timestamp = moment(invite.createdAt).tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm:ss z');

    // Calculate the remaining time for the invite to expire
    const remainingTime = expiresIn > 0 ? moment.duration(expiresIn).humanize() : 'Never';

    // Create an embed with the information
    const embed = new EmbedBuilder()
      .setTitle('Invite Created')
      .setColor('#33B5E5')
      .addFields(
        {name: "Invite Code:", value: `${inviteCode}`, inline: false},
        {name: "Created By", value: `${inviter}`, inline: false},
        {name: "Created On", value: `${timestamp}`, inline: false},
        {name: "Expires In", value: `${remainingTime}`, inline: false},
        {name: "Max Uses", value: `${maxUses}`, inline: false}
      )
      .setTimestamp();

    // Send the embed to the desired channel or log it
    // Replace 'channelId' with the actual channel ID you want to send the message to
    const admchannel = invite.guild.channels.cache.get(c.Administration.BotLogChannel);
    if (admchannel) {
      admchannel.send({ embeds: [embed] });
    } else {
      console.error('Channel not found!');
    }
  } catch (error) {
    console.error('Error in inviteCreate event:', error);
  }
});
 