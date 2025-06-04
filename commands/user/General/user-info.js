const { EmbedBuilder, PermissionsBitField } = require('discord.js');
const moment = require('moment');
const c = require('../../../config/config');

module.exports = {
    name: "User Info",
    type: 2,
    run: async (client, interaction, config, db) => {

        const user = interaction.guild.members.cache.get(interaction.targetId);

        // Joined server/discord handler:
        const joinedAgoCalculator = {
            fetch: {
                user(userInput, type) {
                    if (!userInput) throw new ReferenceError('You didn\'t provide the user to calculate.');

                    if (type === "discord") {
                        const joinedDiscordTimestampInNumber = new Date().getTime() - userInput.createdTimestamp;
                        const joinedDiscordTimestampInString = moment(userInput.user.createdAt).fromNow();

                        return joinedDiscordTimestampInString.toString(); // Just making sure it's string.
                    } else if (type === "server") {
                        const joinedServerTimestampInNumber = new Date().getTime() - userInput.joinedTimestamp;
                        const joinedServerTimestampInString = moment(userInput.joinedAt).fromNow();

                        return joinedServerTimestampInString.toString(); // Just making sure it's string.
                    } else throw new ReferenceError('Invalid type. Use "discord" or "server" only.');
                }
            }
        };

        // Bot type handler:
        const bot = {
            true: "Yes",
            false: "No"
        };

        // Acknowledgements handler:
        // L for Dyno developers
        const acknowledgements = {
            fetch: {
                user(userInput) {
                    let result;

                    try {
                        if (userInput.permissions.has(PermissionsBitField.ViewChannel)) result = "Server Member - Rank 6";
                        if (userInput.permissions.has(PermissionsBitField.ModerateMembers)) result = "Server Moderator - Rank 5";
                        if (userInput.permissions.has(PermissionsBitField.ManageServer)) result = "Server Manager - Rank 4";
                        if (userInput.permissions.has(PermissionsBitField.Administrator)) result = "Server Administrator - Rank 3";
                        if (userInput.id === interaction.guild.ownerId) result = "Server Owner - Rank 2";
                        if (userInput.id === c.Users.Owner) result = "Bot Administrator - Rank 1"

                    } catch (e) {
                        result = "Server Member - Rank 7";
                    };

                    return result;
                }
            }
        };

        // Finals:
        return interaction.reply(
            {
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`${user.user.username}'s information:`)
                        .setThumbnail(user.displayAvatarURL(
                            {
                                dynamic: true
                            }
                        ))
                        .addFields(
                            {
                                name: "Display Name",
                                value: `${user.user}`,
                                inline: true
                            },
                            {
                                name: "Discord ID",
                                value: `\`${user.id}\``,
                                inline: true
                            },
                            {
                                name: `Roles (Total: ${user.roles.cache.size - 1})`, // Use "-1" because we removed the "@everyone" role 
                                value: `${user.roles.cache.map((ROLE) => ROLE).join(' ').replace('@everyone', '') || "[No Roles]"}`,
                                inline: true
                            },
                            {
                                name: "Joined Server on",
                                value: `${new Date(user.joinedTimestamp).toLocaleString()}\n(${joinedAgoCalculator.fetch.user(user, "server")})`,
                                inline: true
                            },
                            {
                                name: "Joined Discord on",
                                value: `${new Date(user.user.createdTimestamp).toLocaleString()}\n(${joinedAgoCalculator.fetch.user(user, "discord")})`,
                                inline: true
                            },
                            {
                                name: "Bot",
                                value: `${bot[user.user.bot]}`,
                                inline: true
                            },
                            {
                                name: "Rank",
                                value: `${acknowledgements.fetch.user(user)}`
                            }
                        )
                        .setColor('Blue')
                ],
                ephemeral: true
            }
        );

    },
};
