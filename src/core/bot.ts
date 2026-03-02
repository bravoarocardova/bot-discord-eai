import env from "../config/env.js";
import { Client, Events, GatewayIntentBits } from "discord.js";
import messageCreate from "../events/messagecreate/messageCreate.js";
import interactionCreate from "../events/slash/interactionCreate.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, () => {
  console.log(`Logged in as ${client.user?.tag}!`);
});

client.on(Events.InteractionCreate, interactionCreate);

client.on(Events.MessageCreate, messageCreate(client));

client.login(env.BOT_TOKEN);
