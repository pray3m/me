import { initBotId } from "botid/client/core"

// Vercel BotID: invisibly attaches a bot-check to these requests, which the
// route verifies with `checkBotId()`. Only the paid AI endpoint is protected.
initBotId({
  protect: [{ path: "/api/chat", method: "POST" }],
})
