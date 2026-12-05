const get = require('../functions/fetch');
const components = require('../components/export');
const emojis = require('../data/emojis.json');
const links = require('../data/links.json');

async function project(interaction) {
    await interaction.deferReply();

    const id = interaction.options.getNumber('id');

    const information = await get(links.project);

    if (information) {
        return interaction.editReply(components.project(information));
    } else {
        return interaction.editReply(components.container(
            `${emojis.error} Error while fetching project information`,
            16756224
        ));
    }
}

module.exports = project;
