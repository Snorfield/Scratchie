const get = require('../functions/fetch');
const components = require('../components/export');
const emojis = require('../data/emojis.json');
const links = require('../data/links.json');

async function profile(interaction) {
    await interaction.deferReply();

    const username = interaction.options.getString('username');

    const information = await get(links.profile);

    if (information) {
        return interaction.editReply(components.profile(information));
    } else {
        return interaction.editReply(components.container(
            `${emojis.error} Error while fetching user information`,
            16756224
        ));
    }
}

module.exports = profile;
