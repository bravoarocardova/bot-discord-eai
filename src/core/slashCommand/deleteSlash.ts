import { REST, Routes } from "discord.js";
import env from "../../config/env.js";

const rest = new REST().setToken(env.BOT_TOKEN);

type DeleteSlashCommandOptions =
  | { all: true }
  | {
      all: false;
      commandId: string;
    };

function deleteGlobalSlashCommand(options: DeleteSlashCommandOptions) {
  if (options.all) {
    rest
      .put(Routes.applicationCommands(env.CLIENT_ID), { body: [] })
      .then(() =>
        console.log("Successfully deleted all global application commands."),
      )
      .catch(console.error);
  } else {
    rest
      .delete(Routes.applicationCommand(env.CLIENT_ID, options.commandId))
      .then(() =>
        console.log("Successfully deleted global application command."),
      )
      .catch(console.error);
  }
}

function deleteGuildSlashCommand(
  guildId: string,
  options: DeleteSlashCommandOptions,
) {
  if (options.all) {
    rest
      .put(Routes.applicationGuildCommands(env.CLIENT_ID, guildId), {
        body: [],
      })
      .then(() =>
        console.log("Successfully deleted all guild application commands."),
      )
      .catch(console.error);
  } else {
    rest
      .delete(
        Routes.applicationGuildCommand(
          env.CLIENT_ID,
          guildId,
          options.commandId,
        ),
      )
      .then(() =>
        console.log("Successfully deleted guild application command."),
      )
      .catch(console.error);
  }
}
