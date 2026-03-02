import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import { postDcBotAiWebhook } from "../../../../services/n8nWebhook.js";
import { Command } from "../../../../types/Command.js";
import { PostWebhookN8N } from "../../../../types/PostWebhookN8N.js";

export default {
  enabled: true,
  onlyOwner: false,
  scope: "global",
  data: new SlashCommandBuilder()
    .setName("eai-ch-reset")
    .setDescription("Reset the EAI session for the current channel."),
  async execute(interaction: ChatInputCommandInteraction) {
    try {
      const data: PostWebhookN8N = {
        sessid: `${interaction.guildId}-${interaction.channelId}`,
        user: interaction.user.username,
        content: "/reset-chat-memory-session",
      };

      interaction.deferReply();

      const res = await postDcBotAiWebhook(data);
      await interaction.editReply({ content: res });
    } catch (error) {
      await interaction.editReply({
        content: "Error processing your request.",
      });
    }
  },
} as Command;
