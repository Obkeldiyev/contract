import crypto from "crypto";

const states = new Map<string, number>();

const STATE_TTL_MS = 5 * 60 * 1000;

export function createState(): string {
  const state = crypto.randomBytes(32).toString("hex");

  states.set(state, Date.now() + STATE_TTL_MS);

  return state;
}

export function verifyState(state: string): boolean {
  const expiresAt = states.get(state);

  if (!expiresAt) {
    return false;
  }

  states.delete(state);

  if (Date.now() > expiresAt) {
    return false;
  }

  return true;
}