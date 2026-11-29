const {
    ContainerBuilder,
    TextDisplayBuilder,
    MessageFlags
} = require('discord.js');
const get = require('../functions/fetch');
const components = require('../components/export');
const channels = require('../data/channels.json');

async function resolve(interaction) {
    const channel = interaction.channel;
    let body;
    let locked = false;
    const RESOLVED_TAG = "1142779311611465819";

    if (!channel?.isThread() && channel.parentId !== channels['help-channel']) {
        body = "Not a help channel!";
    } else if (channel.ownerId !== interaction.user.id) {
        body = "You do not have permission to resolve this post.";
    } else {
        body = "Post resolved. If you think this is a mistake, please tell a moderator to reopen this post.";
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

        if (locked && !channel.appliedTags.includes(RESOLVED_TAG)) {
            await channel.setLocked(true);
            await channel.setAppliedTags([...channel.appliedTags, RESOLVED_TAG].slice(0, 5));
        }
    }
    } else {
        return interaction.editReply(components.container(
            "Error with resolve!",
            16756224
        ));
    }
}

module.exports = resolve;
