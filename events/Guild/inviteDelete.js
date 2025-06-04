const { EmbedBuilder } = require("discord.js");
const client = require("../../index");
const c = require("../../config/config.js");

module.exports = {
  name: "inviteDelete"
};

client.on('inviteDelete', async (invite) => {
  try {
    // Get information about the invite
    const inviteCode = invite.code;

    // Create an embed with the information
    const embed = new EmbedBuilder()
        .setTitle('Invite Deleted')
        .setColor('#FF4444')
        .addFields(
          {name: 'Invite Code', value: `${inviteCode}`, inline: true}
        )
        .setTimestamp();

    // Send the embed to the desired channel or log it
    // Replace 'channelId' with the actual channel ID you want to send the message to
    const channel = invite.guild.channels.cache.get(c.Administration.BotLogChannel);
    if (channel) {
        channel.send({ embeds: [embed] });
    } else {
        console.error('Channel not found!');
    }
  } catch (error) {
    console.error('Error in inviteDelete event:', error);
  }
});
 