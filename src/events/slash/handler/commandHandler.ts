import { Collection } from "discord.js";
import { readdirSync } from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import env from "../../../config/env.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ext = env.nodeEnv === "production" ? ".js" : ".ts";

const commandHandler = async () => {
  const command = new Collection<string, any>();

  const foldersPath = path.join(__dirname, "../commands");
  const commandFolders = readdirSync(foldersPath);

  for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = readdirSync(commandsPath).filter((f) =>
      f.endsWith(ext),
    );

    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const fileUrl = pathToFileURL(filePath).href;
      const imported = await import(fileUrl);
      const cmd = imported.default ?? imported;

      if (cmd.enabled && "data" in cmd && "execute" in cmd) {
        if (cmd.onlyOwner) cmd.data.setDefaultMemberPermissions(0);
        command.set(cmd.data.name, cmd);
      } else {
        console.log(
          `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
        );
      }
    }
  }

  return command;
};

export default commandHandler;
