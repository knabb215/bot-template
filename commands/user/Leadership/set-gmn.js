const { EmbedBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');
let id, username; 
const c = require("../../../config/config");

module.exports = {
    name: "Set GMN",
    type: 2,
    run: async (client, interaction, config, db) => {
      if (c.Settings.SetGMN.isOn == false) {
          return interaction.reply({ embeds: [
              new EmbedBuilder()
                .setTitle("🚫 Feature Disabled")
                .setDescription("SetGMN has been disabled in the bot's configuration file. \nContact an Administrator to have this feature turned on.")
                .setColor("Red")
          ], ephemeral: true})
      }
      const user = interaction.targetUser;
      id = user.id;
      username = user.username;
      console.log(`[Set GMN] was just started by:`.yellow + ` ${interaction.user.tag}`.magenta + ` and targets the user: `.yellow + `${username}`.magenta + ` Discord account ID:`.yellow +  `${id}`.magenta)
      const modal = new ModalBuilder()
      .setCustomId('setGMN')
      .setTitle('Set GMN')
      const something = new TextInputBuilder()
      .setCustomId('newgmn')
      .setLabel("Enter new GMN")
      .setRequired(true)
      .setMaxLength(32)
      .setMinLength(5)
      .setStyle(TextInputStyle.Short);
      const ActionRow = new ActionRowBuilder().addComponents(something);
      modal.addComponents(ActionRow);

      // Activity Tracking
      const recordActivity = require('../../../functions/activity-check');
      await recordActivity(interaction);
      
      await interaction.showModal(modal);
    }, //end of run
    getUserId: () => id,
    getUserName: () => username,
};