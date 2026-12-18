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
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            await say(`<@${event.user}>`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('The slack bonnie is running!!')
})();