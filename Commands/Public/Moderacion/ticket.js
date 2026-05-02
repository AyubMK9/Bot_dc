const { ChatInputCommandInteraction, SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, PermissionFlagsBits, ButtonStyle, EmbedBuilder, ChannelType} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
    .setName("ticket")
    .setDescription("Abre un ticket para poder solucionar algun problema")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     */

    async execute(interaction) {
        const button = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
            .setCustomId(`tick`)
            .setLabel(`Nuevo ticket`)
            .setStyle(ButtonStyle.Success)
        );

            const embed = new EmbedBuilder()
            .setTitle(`Dale al boton para abrir ticket y poder ayudarte :D`)

            const embed2 = new EmbedBuilder()
            .setTitle(`Bienvenido a tu nuevo ticket, en un momento te responderan`)


            await interaction.channel.send({embeds: [embed], components: [button]})
            await interaction.reply({content: `El mensaje de ticket se envio de forma correcta`, ephemeral: true})

            const collector = interaction.channel.createMessageComponentCollector();

            collector.on(`collect`, async(i) => {
                const channel = await interaction.guild.channels.create({
                    name: `tickets ${i.user.tag}`,
                    type: ChannelType.GuildText,
                    parent: `1339666051910205532`
                });

                channel.permissionOverwrites.create(i.user.id, {
                    ViewChannel: true,
                    SendMessages: true
                });

                await channel.permissionOverwrites.edit(channel.guild.roles.everyone, {
                    ViewChannel: false,
                    SendMessages: false
                });

                if (!i.replied) {
                await i.reply({
                    content: `Tu ticket se creo con exito`,
                    ephemeral: true,
                });
            }


                await channel.send({embeds: [embed2]});
            });
    },
};