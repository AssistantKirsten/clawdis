import { HEARTBEAT_TOKEN } from "./tokens.js";

export const HEARTBEAT_PROMPT = "HEARTBEAT";
export const RESTART_CONTINUE_PROMPT =
  "The gateway just restarted. Send a brief message to your human letting them know you're back online and ready to continue. Do NOT reply with HEARTBEAT_OK - this requires a real response.";

export function stripHeartbeatToken(raw?: string) {
  if (!raw) return { shouldSkip: true, text: "" };
  const trimmed = raw.trim();
  if (!trimmed) return { shouldSkip: true, text: "" };
  if (trimmed.includes(HEARTBEAT_TOKEN)) {
    return { shouldSkip: true, text: "" };
  }
  return { shouldSkip: false, text: trimmed };
}
