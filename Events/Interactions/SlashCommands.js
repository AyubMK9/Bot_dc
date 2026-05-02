const { ChatInputCommandInteraction } = require("discord.js");

module.exports = {
    name: "interactionCreate",
    /**
     * 
     * @param {*} interaction 
     */
    execute(interaction, client) {
        if (!interaction.isChatInputCommand()) return;

        const command = client.commands.get(interaction.commandName);
        if(!command)
        return interaction.reply({
            content: "This command is outdated",
            ephermal: true, 
        });

        if (command.developer && interaction.user.id !== "913838459012149308")
        return interaction.reply({
            content: "Este comando es solo para el developer",
            ephermal: true,
        });

        command.execute(interaction, client);
    },
};
