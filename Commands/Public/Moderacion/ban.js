const { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, Options } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
    .setName("ban")
    .setDescription("baneo a un usuario del server que elijas")
    .addUserOption((option) => option.setName(`usuario`).setDescription(`Usuario a banear`).setRequired(true))
    .addStringOption((option) => option.setName(`razon`).setDescription(`Razon del baneo`))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     */

    async execute(interaction, client) {
        const user = interaction.options.getUser(`usuario`);
        const { guild } = interaction;

        let razon = interaction.options.getString(`razon`);
        const member = await interaction.guild.members.fetch(user.id).catch(console.error);

    if (!razon) razon = "No hay razon";
    if(user.id === interaction.user.id) return interaction.reply({content: `No puedes banearte a ti mismo`, ephemeral: true});
    if(user.id === client.user.id) return interaction.reply({content: `No puedes banearme ami`, ephemeral: true});
    if(member.roles.highest.position>= interaction.member.roles.highest.postion) return interaction.reply({content: `No puedes banear a alguien con un rango igual o superior al tuyo`, ephemeral: true});
    if(!member.kickable) return interaction.reply({content: `No puedo banear a alguien con un rol superior al mio`, ephemeral: true});

    const embed = new EmbedBuilder()
    .setAuthor({name: `${guild.name}`, iconURL: `${guild.iconURL({dynamic: true}) || "https://cdn.discordapp.com/attachments/1053464482095050803/1053464952607875072/PRywUXcqg0v5DD6s7C3LyQ.png"}`})
    .setTitle(`${user.tag} ha sido baneado del server`)
    .setColor(`#ff0000`)
    .setTimestamp()
    .setThumbnail(`${user.displayAvatarURL({ dynamic: true })}`)
    .setFields({ name: `razon`, value: `${razon}` });

    await member.ban({ deleteMessageSeconds: 400, reason: razon }).catch(console.error);

    interaction.reply({embeds: [embed]});

    },
};