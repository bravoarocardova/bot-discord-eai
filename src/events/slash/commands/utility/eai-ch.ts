import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import { postDcBotAiWebhook } from "../../../../services/n8nWebhook.js";
import { Command } from "../../../../types/Command.js";
import { PostWebhookN8N } from "../../../../types/PostWebhookN8N.js";

export default {
  enabled: true,
  onlyOwner: false,
  scope: "global",
  data: new SlashCommandBuilder()
    .setName("eai-ch")
    .setDescription("Ask anything to EAI and share memory in this channel!")
    .addStringOption((option) =>
      option
        .setName("question")
        .setDescription("The question you want to ask")
        .setRequired(true),
    ),
  async execute(interaction: ChatInputCommandInteraction) {
    try {
      const data: PostWebhookN8N = {
        sessid: `${interaction.guildId}-${interaction.channelId}`,
        user: interaction.user.username,
        content: interaction.options.getString("question", true),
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
