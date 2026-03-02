import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";
import { Command } from "../../../../types/Command.js";

export default {
  enabled: true,
  onlyOwner: false,
  scope: "global",
  data: new SlashCommandBuilder()
    .setName("user")
    .setDescription("Provides information about the user."),
  async execute(interaction: ChatInputCommandInteraction) {
    // interaction.user is the object representing the User who ran the command
    // interaction.member is the GuildMember object, which represents the user in the specific guild
    await interaction.reply({
      content: `This command was run by ${interaction.user.username}, who joined on ${interaction.user.createdAt}.`,
      flags: MessageFlags.Ephemeral,
    });
  },
} as Command;
