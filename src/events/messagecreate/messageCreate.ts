import { Client, Message, OmitPartialGroupDMChannel } from "discord.js";
import { postDcBotAiWebhook } from "../../services/n8nWebhook.js";
import { PostWebhookN8N } from "../../types/PostWebhookN8N.js";

const messageCreate =
  (client: Client) => async (message: OmitPartialGroupDMChannel<Message>) => {
    if (message.content === "debug") {
      console.log(message);
    }

    if (message.content === "ping") {
      message.reply("pong");
    }

    if (message.content === "hello") {
      message.reply("Hello there!");
    }

    if (message.content.includes("eai")) {
      if (message.author.bot) return; // Ignore messages from bots
      try {
        const data: PostWebhookN8N = {
          sessid: message.author.id,
          user: message.author.username,
          content: message.content,
        };

        const res = await postDcBotAiWebhook(data);
        message.reply(res);
      } catch (error) {
        console.error("Error processing eai command:", error);
        message.reply(
          "Sorry, something went wrong while processing your request.",
        );
      }
    }

    if (message.mentions.has(client.user?.id as string)) {
      const data: PostWebhookN8N = {
        sessid: message.author.id,
        user: message.author.username,
        content: message.content,
      };

      message.reply(
        "Ngapain nge-mention aku? Lagi sibuk nih, coba nanti aja ya!",
      );
    }
  };

export default messageCreate;
