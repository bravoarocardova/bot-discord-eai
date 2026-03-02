import { REST, Routes } from "discord.js";
import env from "../../config/env.js";
import commandHandler from "../../events/slash/handler/commandHandler.js";

const rest = new REST({ version: "10" }).setToken(env.BOT_TOKEN);

(async function deploy() {
  const globalCommands: any[] = [];
  const guildCommands: Record<string, any[]> = {};

  try {
    const commands = await commandHandler();

    globalCommands.push(
      commands
        .filter((cmd) => cmd.scope === "global")
        .map((cmd) => cmd.data.toJSON()),
    );

    commands
      .filter((cmd) => cmd.scope === "guild")
      .map((cmd) => {
        const guilds = cmd.guildIds || [env.DEV_GUILD_ID];

        guilds.forEach((guildId: string) => {
          if (!guildCommands[guildId]) guildCommands[guildId] = [];
          guildCommands[guildId].push(cmd.data.toJSON());
        });
      });

    console.log("sync slash command...");

    if (globalCommands.length > 0) {
      const data = (await rest.put(Routes.applicationCommands(env.CLIENT_ID), {
        body: globalCommands.flat(),
      })) as unknown[];
      console.log(
        `Successfully reloaded  ${data.length} Global application (/) commands.`,
      );
    }

    for (const guildId in guildCommands) {
      const data = (await rest.put(
        Routes.applicationGuildCommands(env.CLIENT_ID, guildId),
        {
          body: guildCommands[guildId],
        },
      )) as unknown[];
      console.log(
        `Successfully reloaded ${data.length} Guild application (/) commands for guild ${guildId}.`,
      );
    }

    console.log("✅ slash synced (auto delete + add + update)");
  } catch (error) {
    console.error(error);
  }
})();
