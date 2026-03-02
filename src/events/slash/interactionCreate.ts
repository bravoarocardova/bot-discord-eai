import { Interaction, MessageFlags } from "discord.js";
import commandHandler from "./handler/commandHandler.js";
import { env } from "process";

const interactionCreate = async (interaction: Interaction) => {
  if (
    !interaction.isChatInputCommand() &&
    !interaction.isButton() &&
    !interaction.isStringSelectMenu() &&
    !interaction.isModalSubmit() &&
    !interaction.isAutocomplete()
  )
    return;

  try {
    const commands: Map<string, any> = await commandHandler();
    if (interaction.isChatInputCommand()) {
      const command = commands.get(interaction.commandName);

      if (!command) {
        console.error(`Command ${interaction.commandName} not found`);
        return;
      }
      if (command.onlyOwner && !env.OWNER_IDS?.includes(interaction.user.id)) {
        await interaction.reply({
          content: "You don't have permission to use this command.",
          flags: MessageFlags.Ephemeral,
        });
        return;
      }
      await command.execute(interaction);
    }
  } catch (error) {
    console.error(error);
    if (interaction.isRepliable()) {
      await interaction.reply({
        content: "Terjadi error!",
        flags: MessageFlags.Ephemeral,
      });
    }
  }
};

export default interactionCreate;
