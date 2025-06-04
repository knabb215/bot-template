const { EmbedBuilder, Embed } = require("discord.js");
const client = require("../../index");
const c = require("../../config/config.js");
const moment = require('moment-timezone');
const mysql = require('mysql2/promise');

module.exports = {
  name: "guildMemberRemove"
};

client.on('guildMemberRemove', async (member) => {
  
  const admchannel = client.channels.cache.get(c.Administration.BotLogChannel);
  const nowTimestamp = Date.now();
  console.log(`Now Timestamp: ${nowTimestamp}`);
  console.log(`Member Joined Timestamp: ${member.joinedTimestamp}`);
  const tsDifference = nowTimestamp - member.joinedTimestamp;
  const duration = moment.duration(tsDifference);
    const years = duration.years();
    const months = duration.months();
    const days = duration.days();
    const hours = duration.hours();
    const minutes = duration.minutes();
    const seconds = duration.seconds();
    const formattedDuration = `${years} years, ${months} months, ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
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
        'UPDATE members SET username=?, discord_id=?, left_on=? WHERE discord_id=?',
        [member.user.username, member.user.id, CURRENT_TIMESTAMP, member.user.id]
    );
  }
    const embed = new EmbedBuilder()
      .setTitle('Member Departed')
      .setColor('#CC0000')
      .addFields(
        {name: "Username", value: `${member.user.username}`, inline: true},
        {name: "Mention", value: `<@${member.user.id}>`, inline: true},
        {name: "Discord ID", value: `${member.user.id}`, inline: false},
        {name: "Server", value: `${member.guild.name}`, inline: false},
        {name: "Joined on", value: `${moment(member.joinedTimestamp).tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm z')}`, inline: false},
        {name: "Departed on", value: `${moment().tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm z')}`, inline: false},
        {name: "Time in Server", value: `${formattedDuration}`, inline: false}
      )
      .setThumbnail(`${member.displayAvatarURL({ dynamic: true})}`)
      .setTimestamp();
      await admchannel.send({ embeds: [embed] });
    console.log(`${member.user.username} has left ${member.guild.name}.`)
  } catch (error) {
    console.error('Error in guildMemberRemove event:', error);
  }
});
 