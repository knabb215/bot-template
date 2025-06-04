const { EmbedBuilder } = require("discord.js");
const { getUserId, getUserName } = require("../commands/user/Leadership/set-gmn");
module.exports = {
    id: "setGMN",
    run: async (client, interaction, config, db) => {
        const id = getUserId();
        const username = getUserName();
        const user = interaction.guild.members.cache.get(id);
        const newgmn = interaction.fields.getTextInputValue('newgmn')
        user.setNickname(newgmn)
        console.log(`[Set Nickname] has finished:`.yellow + ` ${username}`.magenta + `'s Nickname has been changed to: `.yellow + `${newgmn}`.magenta)
        return interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle(`Nickname Set for: ${username}`)
                    .setDescription('**New Nicknjame:** ' + newgmn)
                    .setFooter({ text: 'This action has been logged.' })
            ],
            ephemeral: true
        });
    },
};
