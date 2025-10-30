import axios from "axios";

// Placeholder webhook URL
const WEBHOOK_URL = "https://webhook.site";

export const sendToWebhook = async (payload) => {
  try {
    await axios.post(WEBHOOK_URL, payload);
  } catch (error) {
    console.error("Webhook Error:", error);
  }
};
