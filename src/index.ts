import { App } from "@slack/bolt";
import { config } from "dotenv";
config();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            await say(`haiii <@${event.user}>!! welcome to the channel!! have fun and torture others! :neofox_floof_cute:`);
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('The slack bonnie is running!!')
})();
app.message('art', async ({ message, say }) => {

  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`daymn that looks ugly <@${message.user}> (╯°□°）╯︵ ┻━┻`);
  }
});
app.command('/bonnie-echo', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`okay says you <@${command.user_id}> talking to me like that, im sliming you out I KNOW WHERE YOU LIVE IM SENTIENT`);
});