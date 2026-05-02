const { ChatInputCommandInteraction, SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
    .setName("boton")
    .setDescription("Te enseña como funciona un boton en discord"),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     */

    async execute(interaction) {

const button = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
    .setCustomId(`prueba`)
    .setLabel(`Inicio`)
    .setStyle(ButtonStyle.Success),

    new ButtonBuilder()
    .setCustomId(`prueba2`)
    .setLabel(`pagina 1`)
    .setStyle(ButtonStyle.Success),

    new ButtonBuilder()
    .setCustomId(`prueba3`)
    .setLabel(`pagina 2`)
    .setStyle(ButtonStyle.Success) 
);

    const embed = new EmbedBuilder()
    .setTitle(`menu`)
    .setDescription(`pagina 1 comandos buenardos
         pagina 2 comandos de moderacion`)

    const embed2 = new EmbedBuilder()
    .setTitle(`comandos buenardos`)
    .setDescription(`/user 
        Te mostrara algo buenardo`)

    const embed3 = new EmbedBuilder()
    .setTitle(`comandos de moderacion`)
    .addFields({
        name:`/ban`,
        value: `patearas a un usuario del server`
    })

await interaction.reply({embeds: [embed], components: [button]});

const collector = interaction.channel.createMessageComponentCollector();
filter: (i) => i.user.id === interaction.user.id,

collector.on(`collect`, async (i) => {

    if(i.customId === `prueba`) {
        if(i.user.id !== interaction.user.id)
            return await i.reply({ content: `Solo la persona que utilizo el comando puede utilizar los comandos`, ephemeral: true})
        await i.update({embeds: [embed], components: [button]})
    }

    if(i.customId === `prueba2`) {
        if(i.user.id !== interaction.user.id)
            return await i.reply({ content: `Solo la persona que utilizo el comando puede utilizar los comandos`, ephemeral: true})
        await i.update({embeds: [embed2], components: [button]})
    }

    if(i.customId === `prueba3`) {
        if(i.user.id !== interaction.user.id)
            return await i.reply({ content: `Solo la persona que utilizo el comando puede utilizar los comandos`, ephemeral: true})
        await i.update({embeds: [embed3], components: [button]})
    }

});

    },
};