const { ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');

module.exports = {
  config: { 
    name: 'presence',
    description: 'Update bot presence',
    usage: 'presence'
  },
  permissions: ['SendMessages'], // Since the "owner" is TRUE, then we can set the permissions to 'sendMessages'.
  owner: true,
  run: async (client, message, args, prefix, config, db) => {
    const options = [
      { label: 'Online', value: 'online', emoji: '🟢' },
      { label: 'Idle', value: 'idle', emoji: '🟡' },
      { label: 'Do Not Disturb', value: 'dnd', emoji: '🔴' },
      { label: 'Offline', value: 'offline', emoji: '⚫' },
    ];

    const selectMenu = new StringSelectMenuBuilder()
      .setCustomId('presence-select')
      .setPlaceholder('Select a presence')
      .addOptions(options);

    const row = new ActionRowBuilder().addComponents(selectMenu);

    const msg = await message.channel.send({
      content: 'Please select a presence',
      components: [row],
      ephemeral: true
    });

    const filter = (i) =>
      i.customId === 'presence-select' && i.user.id === message.author.id;

    const collector = msg.createMessageComponentCollector({
      filter,
      time: 15000,
    });

    collector.on('collect', async (i) => {
      const selectedOption = i.values[0];
      let status;
      switch (selectedOption) {
        case 'online':
          status = 'online';
          break;
        case 'idle':
          status = 'idle';
          break;
        case 'dnd':
          status = 'dnd';
          break;
        case 'invisible':
          status = 'invisible';
          break;
        default:
          break;
      }
      await client.user.setStatus(status);
      await i.update({
        content: `Bot status updated to ${status}`,
        components: [],
      });
    });

    collector.on('end', (collected) => {
      if (collected.size === 0) {
        msg.edit({
          content: 'No response received',
          components: [],
        });
      }
    });
  },
};
