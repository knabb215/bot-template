const { EmbedBuilder, Embed } = require("discord.js");
const client = require("../../index");
const c = require("../../config/config.js");
const moment = require('moment-timezone');
const mysql = require('mysql2/promise');

module.exports = {
  name: "guildMemberAdd"
};

client.on('guildMemberAdd', async (member) => {
  
  const admchannel = client.channels.cache.get(c.Administration.BotLogChannel);
  try {
    const dbConfig = {
      host: c.Database.Host,
      user: c.Database.Username,
      password: c.Database.Password,
      database: c.Database.Database
    };
    const pool = await mysql.createPool(dbConfig);
    const connection = await pool.getConnection();  

    const [rows] = await connection.execute('SELECT * FROM members WHERE discord_id = ?', [member.user.id]);

    if (rows.length === 0) {
        await connection.execute(
            'INSERT INTO members (username, discord_id, joined_on) VALUES (?, ?, ?)',
            [member.user.username, member.user.id, CURRENT_TIMESTAMP]
        ); 
    } else { 
        await connection.execute(
          'UPDATE members SET username=?, discord_id=?, joined_on=? WHERE discord_id=?',
          [member.user.username, member.user.id, CURRENT_TIMESTAMP, member.user.id]
        );
    }

    await connection.release();
    const embed = new EmbedBuilder()
      .setTitle('Member Joined')
      .setColor('#007E33')
      .addFields(
        {name: "Username", value: `${member.user.username}`, inline: true},
        {name: "Mention", value: `<@${member.user.id}>`, inline: true},
        {name: "Discord ID:", value: `${member.user.id}`, inline: false},
        {name: "Server", value: `${member.guild.name}`, inline: false},
        {name: "Joined on", value: `${moment(member.joinedTimestamp).tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm z')}`, inline: false}
      )
      .setThumbnail(`${member.displayAvatarURL({ dynamic: true})}`)
      .setTimestamp();
      await admchannel.send({ embeds: [embed] });
    console.log(`${member.user.username} has joined ${member.guild.name}.`)
  } catch (error) {
    console.error('Error in guildMemberAdd event:', error);
  }
});
 