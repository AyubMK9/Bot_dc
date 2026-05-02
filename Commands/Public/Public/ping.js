const { ChatInputCommandInteraction, SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
    .setName("gap")
    .setDescription("Te responde algo muy peculiar"),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     */

    execute(interaction) {
        interaction.reply({content: "BIENVENIDOS A MOVISTAR PLUS LIGA DE CHAMPIÑONES"});
    },
};