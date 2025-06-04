const { EmbedBuilder } = require("discord.js");
const moment = require('moment');

module.exports = {
    name: "stats",
    description: "Provides statistical information about my execution state.",
    type: 1,
    options: [],
    permissions: {
        DEFAULT_MEMBER_PERMISSIONS: "Administrator"
    },
    run: async (client, interaction, config) => {
        var uptime = client.uptime/1000;
        var dur = moment.duration(uptime, 'seconds').humanize();
        
        return interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle("Statistical Information")
                    .setDescription(`Here is some information about my current execution state.`)
                    .addFields(
                        {name: "Ping Latency", value: `${Date.now() - interaction.createdTimestamp}ms`, inline: true},
                        {name: "API Latency", value: `${Math.round(client.ws.ping)}ms`, inline: true},
                        {name: "Uptime", value: `${dur}`, inline: true},
                        {name: "Memory Usage", value: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`, inline: true},
                        {name: "Total Servers Joined", value: `${client.guilds.cache.size}`, inline: true},
                        {name: "Total Members Visible", value: `${client.users.cache.size}`, inline: true},
                    )
                    .setColor('Blue')
            ],
            ephemeral: true
        })
    },
};