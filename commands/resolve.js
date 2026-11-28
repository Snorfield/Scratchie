const {
    ContainerBuilder,
    TextDisplayBuilder,
    MessageFlags
} = require('discord.js');
const get = require('../functions/fetch');
const components = require('../components/export');
const channels = require('../data/channels.json');

async function resolve(interaction) {
    await interaction.deferReply();
    const channel = interaction.channel;
    let body;
    let locked = false;

    if (!channel?.isThread() && channel.parentId !== channels['help-channel']) {
        body = "Not a help channel!";
    } else if (channel.ownerId !== interaction.user.id) {
        body = "You do not have permission to resolve this post.";
    } else {
        body = "Post resolved.";
        locked = true;
    }

    if (body) {
        await interaction.deferReply({
            flags: locked ? undefined : MessageFlags.Ephemeral
        });

        const container = new ContainerBuilder()
            .setAccentColor(15770947)
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(body)
            );

        await interaction.editReply({
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });

        if (locked) {
            await channel.setLocked(true);
        }

    } else {
        return interaction.editReply(components.container(
            "Error with resolve!",
            16756224
        ));
    }
}

module.exports = resolve;