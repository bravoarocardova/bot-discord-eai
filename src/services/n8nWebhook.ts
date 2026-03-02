import axios from "axios";
import env from "../config/env.js";
import { PostWebhookN8N } from "../types/PostWebhookN8N.js";

export const postDcBotAiWebhook = async (
  data: PostWebhookN8N,
): Promise<any> => {
  try {
    const res = await axios.post(
      `${process.env.N8N_URL}/dc-bot-ai`,
      {
        sessid: data.sessid,
        user: data.user,
        content: data.content,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Auth-Key": env.AUTH_KEY_N8N as string,
        },
      },
    );

    return res.data.result;
  } catch (error: any) {
    console.error(error.response?.data || error.message);
  } finally {
    console.log("Request to n8n webhook /dc-bot-ai completed");
  }
};
