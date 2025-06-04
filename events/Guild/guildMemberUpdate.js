const { EmbedBuilder } = require("discord.js");
const client = require("../../index");
const c = require("../../config/config.js");

// Define the role IDs for each leadership role
const leadershipRoles = {
  "Community Manager": ["482104690327289857", "760392078562820137"],
  "Senior Lead Moderator": ["824916341244428348", "772820040818229248", "413627744056901653"],
  "Lead Moderator": ["722538661886951505"],
  "Training Lead Moderator": ["791806751414157312", "504406462370676786"],
  "Game Information Lead Moderator": ["1003002518822989915", "928086307559850094", "948745278297632819"],
  "Facebook Reddit Lead Moderator": ["740385978455293972"],
  "Discord Lead Moderator": ["1139927962544783531", "835891695031025694", "697251184955621468", "996039563350908928"]
};

module.exports = {
  name: "guildMemberUpdate"
};

client.on('guildMemberUpdate', async (oldMember, newMember) => {
  // Create an empty array to store the fields
  const fields = [];
  let colorEmbed;
  // Check if any roles were added or removed
  const addedRoles = newMember.roles.cache.filter(role => !oldMember.roles.cache.has(role.id));
  const removedRoles = oldMember.roles.cache.filter(role => !newMember.roles.cache.has(role.id));


  // Check if the username changed
  if (oldMember.user.username !== newMember.user.username) {
    fields.push({ name: 'Username Change', value: `**Old:** ${oldMember.user.username}\n**New:** ${newMember.user.username}`, inline: false });
    colorEmbed = "#FFBB33";
  }

  // Check if the nickname changed
  if (oldMember.displayName !== newMember.displayName) {
    fields.push({ name: 'Nickname Change', value: `**Old:** ${oldMember.displayName}\n**New:** ${newMember.displayName}`, inline: false });
    colorEmbed = "#FFBB33";
  }

  // Check if the avatar changed (optional)
  if (oldMember.displayAvatarURL !== newMember.displayAvatarURL) {
    fields.push({ name: 'Profile Picture Change', value: 'The user\'s profile picture has changed. The new profile picture is displayed in this message.', inline: false });
    colorEmbed = "#FFBB33";
  }

    // Check if the member has the Leadership Team role
    const leadershipTeamRole = newMember.guild.roles.cache.find(role => role.name === 'Leadership Team');

    if (leadershipTeamRole && newMember.roles.cache.has(leadershipTeamRole.id)) {
      let leadershipRoleAssigned = false;
  
      // Assign appropriate leadership roles based on member ID
      for (const [roleName, allowedIDs] of Object.entries(leadershipRoles)) {
        if (allowedIDs.includes(newMember.id)) {
          const role = newMember.guild.roles.cache.find(r => r.name === roleName);
          if (role) {
            // Add the role to the member
            await newMember.roles.add(role);
            fields.push({ name: 'Auto-assigned Role', value: `${roleName}`, inline: false });
            colorEmbed = "#00C851"; // You can set the color you prefer
            leadershipRoleAssigned = true;
          }
        }
      }
  
      // If no leadership roles were assigned, remove the Leadership Team role
      if (!leadershipRoleAssigned) {
        await newMember.roles.remove(leadershipTeamRole);
  
        // Send red embed to the specified channel
        const invalidLeadershipChannel = newMember.guild.channels.cache.get(c.Administration.BotLogChannel);
        if (invalidLeadershipChannel) {
          const embed = new EmbedBuilder()
            .setTitle('Invalid Leadership Member')
            .setColor("#FF4444")
            .setDescription(`${newMember.user.username} is not a member of Leadership. Rejecting the attempt.`)
            .addFields(
              { name: 'Username', value: newMember.user.username, inline: true },
              { name: 'Discord ID', value: newMember.id, inline: true }
            )
            .setTimestamp();
  
          invalidLeadershipChannel.send({ embeds: [embed] });
        } else {
          console.error('Invalid Leadership Channel not found!');
        }
      }
    }

  // Check if the roles changed
  if (addedRoles.size > 0) {
    fields.push({ name: 'Member', value: `${oldMember.displayName}`, inline: false });
    fields.push({ name: 'Roles Added', value: addedRoles.map(role => role.name).join(', '), inline: false });
    colorEmbed = "#00C851";
  }

  if (removedRoles.size > 0) {
    fields.push({ name: 'Member', value: `${oldMember.displayName}`, inline: false });
    fields.push({ name: 'Roles Removed', value: removedRoles.map(role => role.name).join(', '), inline: false });
    colorEmbed = "#FF4444";
  }

  // If any relevant information changed, create and send the embed
  if (fields.length > 0) {
    const embed = new EmbedBuilder()
      .setTitle('User Update')
      .setColor(`${colorEmbed}`)
      .addFields(...fields)
      .setThumbnail(`${newMember.displayAvatarURL({ dynamic: true }) ?? oldMember.displayAvatarURL({ dynamic: true })}`)
      .setTimestamp();

    const channel = newMember.guild.channels.cache.get(c.Administration.BotLogChannel);
    if (channel) {
      channel.send({ embeds: [embed] });
    } else {
      console.error('Channel not found!');
    }
  }
});
