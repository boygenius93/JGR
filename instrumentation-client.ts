import { initBotId } from "botid/client/core";

// This endpoint is the only one that accepts candidate files. Keep this
// in Basic mode and aligned with the route's server-side check.
initBotId({
  protect: [{
    path: "/api/talent-network",
    method: "POST",
    advancedOptions: { checkLevel: "basic" },
  }],
});
