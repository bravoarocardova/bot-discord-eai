import { Interaction, SlashCommandBuilder } from "discord.js";

export type Command = {
  enabled: boolean;
  onlyOwner: boolean;
  data: SlashCommandBuilder;
  execute: (interaction: Interaction) => Promise<void>;
} & ({ scope: "global" } | { scope: "guild"; guildIds: string[] });
