import { App } from "@slack/bolt";
import { config } from "dotenv";
config();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    socketMode: true,  
    slackAppToken: process.env.SLACK_APP_TOKEN!,
});
(async () => {
   app.event('member_joined_channel', async ({ event, client }) => {
    if (event.channel === process.env.CHANNEL_ID!) {
        await client.chat.postMessage({
            channel: event.channel,
            text: `<@${event.user}>`,
        });
    }
});
})();