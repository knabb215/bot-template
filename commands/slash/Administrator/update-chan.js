
const { google } = require('googleapis');
const googleCredentials = require("../../../config/google/credentials.json");
const auth = new google.auth.GoogleAuth({
    credentials: googleCredentials,
    scopes: ['https://www.googleapis.com/auth/documents.readonly'],
  });
const docs = google.docs({ version: 'v1', auth });


module.exports = {
    name: 'update-chan',
    description: 'Update this channel from the associated Google Docs file.',
    type: 1,
    permissions: {
        DEFAULT_MEMBER_PERMISSIONS: "Administrator"
    },
    run: async (client, interaction, config) => {
        const channelId = interaction.channelId;
        const fileID = '1i0V-YjcC8spkpVOtdBuCxAzKv_yrfSZFLTSdWV27xSI';

        // Activity Tracking
        const recordActivity = require('../../../functions/activity-check');
        await recordActivity(interaction);

        // Delete old messages in the channel
        const channel = await interaction.guild.channels.fetch(channelId);
        const messages = await channel.messages.fetch();
        await channel.bulkDelete(messages);

        // Retrieve the content of the Google Docs file
        const res = await docs.documents.get({ documentId: fileID });
        const content = res.data.body.content;

        // Parse and convert the Docs file content to Discord markdown
        let markdown = '';
        for (const element of content) {
            if (element.paragraph && element.paragraph.elements) {
                for (const el of element.paragraph.elements) {
                    if (el.textRun) {
                        let text = el.textRun.content;
                        const textStyle = el.textRun.textStyle;
                        // Apply Discord markdown formatting based on the text style
                        if (textStyle.bold) text = `**${text}**`;
                        if (textStyle.italic) text = `*${text}*`;
                        if (textStyle.underline) text = `__${text}__`;
                        markdown += text;
                    }
                }
                //markdown += '\n'; // Add newline after each paragraph
            }
        }
        // Send the formatted content as Discord messages
        await interaction.reply(markdown);
    }
}