import "dotenv/config";

function getEnvVariable(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Environment variable ${name} is not defined`);
  return value;
}

const env = {
  nodeEnv: process.env.NODE_ENV || "development",

  BOT_TOKEN: getEnvVariable("BOT_TOKEN"),
  CLIENT_ID: getEnvVariable("CLIENT_ID"),
  OWNER_IDS: process.env.OWNER_IDS?.split(",").map((id) => id.trim()) || [],
  DEV_GUILD_ID: getEnvVariable("DEV_GUILD_ID"),

  N8N_URL: getEnvVariable("N8N_URL"),
  AUTH_KEY_N8N: getEnvVariable("AUTH_KEY_N8N"),
};

export default env;
