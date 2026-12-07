import { initBotId } from 'botid/client/core';

// Vercel BotID, Basic level only (free). Pinning checkLevel here and in the route keeps Deep Analysis
// off even if it is turned on in the Vercel dashboard. The level must match checkBotId() in
// app/api/contact/route.ts or every request is flagged.
initBotId({
  protect: [
    { path: '/api/contact', method: 'POST', advancedOptions: { checkLevel: 'basic' } },
  ],
});
