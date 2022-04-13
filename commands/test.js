const { SlashCommandBuilder } = require("@discordjs/builders");
const { isUserDm } = require("../db/controllers/user");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("test")
    .setDescription("Command for testing purposes")
    .addStringOption((option) => {
      return option.setName("mode").setDescription("Dice to roll (in format YdX)");
    }),
  async execute(interaction) {
    const isDm = await isUserDm(interaction.user.id, interaction.channelId);

    return interaction.reply(`Testing stuff! 🤖`);
  },
};
