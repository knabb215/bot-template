const { EmbedBuilder } = require("discord.js");
const moment = require('moment');
require('moment-timezone');
const c = require("../../../config/config");
const mysql = require('mysql2/promise');

const dbConfig = {
    host: c.Database.Host,
    user: c.Database.Username,
    password: c.Database.Password,
    database: c.Database.Database
};

module.exports = {
    name: "invite",
    description: "Generate a one-time invite code for new server members.",
    type: 1,
    options: [
        {
            name: 'channel',
            description: 'Where should the new member be invited?',
            type: 7,
            required: true,
          },
          { 
              name: 'duration',
              description: 'How long should the invite be valid for?',
              type: 3, 
              required: true,
              choices: [
                  { name: '1 day', value: '1d' },
                  { name: '1 week', value: '1w' },
              ]
          },
          {
              name: 'note',
              description: 'Make a note in the database for this invite.',
              type: 3, 
              required: false,
          }
    ],
    permissions: {
        DEFAULT_MEMBER_PERMISSIONS: "Administrator"
    },
    run: async (client, interaction, config) => {
        const username = interaction.user.username;
        const discord_id = interaction.user.id;
        const timestamp = moment(interaction.createdAt).tz('UTC').format('YYYY-MM-DD HH:mm:ss');
        const channel = interaction.options.getChannel('channel');
        const duration = interaction.options.getString('duration');
        const note = interaction.options.getString('note') || "*Not provided*";

        try {
            const pool = await mysql.createPool(dbConfig);
            const connection = await pool.getConnection();

            // Generate the invite
            const invite = await channel.createInvite({ maxUses: 1, maxAge: duration === '1d' ? 86400 : 604800, unique: true });
            const inviteCode = invite.url.match(/discord.gg\/([^&]+)/)[1];
            const [rows] = await connection.execute('SELECT * FROM invites WHERE url = ?', [invite.url]);

            if (rows.length === 0) {
                await connection.execute(
                    'INSERT INTO invites (username, discord_id, created_on, url, duration, note) VALUES (?, ?, ?, ?, ?, ?)',
                    [username, discord_id, timestamp, invite.url, duration, note]
                );

                await connection.release();

                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                        .setTitle("Server Invite")
                        .setDescription(`Please share this server invite with the new member.`)
                        .addFields(
                            {name: "📨 Invite Code", value: `${inviteCode}`, inline: true},
                            {name: "🌐 Invite URL", value: `${invite.url}`, inline: true},
                            {name: "🗓️ Created On", value: `${timestamp}`, inline: true},
                            {name: "⏳ Expires In", value: `${duration}`, inline: true},
                            {name: "#️⃣ Target Channel", value: `${channel}`, inline: true},
                            {name: "📝 Note", value: `${note}`, inline: false}
                        )
                        .setFooter({text: "This invite has been logged to my database."})
                        .setColor('#33B5E5')
                    ],
                    ephemeral: true
                });
            } else {
                await connection.release();

                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                        .setTitle(`Server Invite`)
                        .setDescription(`This invite already exists. Denying command.`)
                        .addFields(
                            {name: "🌐 Invite URL", value: `${invite.url}`, inline: true},
                            {name: "🗓️ Attempted On", value: `${timestamp}`, inline: true},
                            {name: "⏳ Expires In", value: `${duration}`, inline: true},
                            {name: "#️⃣ Target Channel", value: `${channel}`, inline: true},
                            {name: "📝 Note", value: `${note}`, inline: false}
                        )
                        .setColor("Orange")
                    ]
                });
            }
        } catch (error) {
            console.error(error);
            return interaction.reply({ content: `Error: ${error}`, ephemeral: true });
        }
    },
};
