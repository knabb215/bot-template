
const { EmbedBuilder, PermissionsBitField, Embed } = require('discord.js');
const moment = require('moment-timezone');


module.exports = {
    name: "seen",
    description: "Find out when a member was last seen in this channel.",
    type: 1,
    options: [
        {
            name: 'target',
            description: 'The name of the member to search for.',
            type: 6,
            required: true
        },
    ],
    permissions: {
        DEFAULT_MEMBER_PERMISSIONS: "SendMessages"
    },
    run: async (client, interaction, config) => {
        const target = interaction.options.getUser('target');
        const messages = await interaction.channel.messages.fetch(/*{ limit: 100 }*/);
        const lastMessage = messages.find(message => message.author.id === target.id);

        // Activity Tracking
        const recordActivity = require('../../../functions/activity-check');
        await recordActivity(interaction);
    
        if (!lastMessage) {
          await interaction.reply({ embeds: [
            new EmbedBuilder()
              .setTitle(`No results found in #${interaction.channel.name}`)
              .setDescription(`I could not find any messages for ${target.username}`)
              .addFields(
                { name: "🪪 Display Name", value: `${target}`, inline: false },
                { name: "🆔 Discord ID", value: `${target.id}`, inline: false },
              )
              .setFooter({text: "Reminder: The seen command only searches for messages in the channel it was used in."})
              .setColor("Red")
          ], ephemeral: true });
          return;
        }
    
        const now = moment();
        // Parse the original timestamp using moment
        const parsedTimestamp = moment(lastMessage.createdAt, "ddd MMM DD YYYY HH:mm:ss ZZ");
        // Convert to UTC
        const utcTimestamp = parsedTimestamp.utc();
        const formattedReadableUtcTimestamp = utcTimestamp.format("ddd, MMM Do, YYYY @ HH:mm:ss z");
        const formattedUtcTimestamp = utcTimestamp.format("YYYY-MM-DD @ HH:mm:ss");

        const diff = moment.duration(now.diff(formattedUtcTimestamp));
        const agoString = diff.humanize();
        
        const embed = new EmbedBuilder()
          .setColor('#7289DA')
          .setTitle(`Last Message from ${target.username} in #${interaction.channel.name}`)
          .addFields( 
            { name: "🪪 Display Name", value: `${target}`, inline: false },
            { name: "🆔 Discord ID", value: `${target.id}`, inline: false },
            { name: "⌚ Date Sent", value: `${formattedReadableUtcTimestamp}`, inline: false },
            { name: "🗓️ Last Seen", value: `${agoString} ago`, inline: false },
            { name: "💬 Message", value: `${lastMessage.content}`, inline: false },
          )
          .setFooter({text: "Reminder: The seen command only searches for messages in the channel it was used in."})
          .setColor("Aqua")
    
        await interaction.reply({ embeds: [embed], ephemeral: true });        
    } // End of Run
};