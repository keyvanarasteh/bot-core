/** Conversation/session state. Ported from workers-lab `core/session.ts`; the D1 store stays
 * app-side there, the package ships the interface + memory + KV implementations.
 */
import { nowUtc } from './time';

/** A conversation in progress: its name, its step and whatever it has collected so far. */
export interface ConversationState {
  name: string;
  step?: string;
  [field: string]: unknown;
}

export interface Session {
  conv?: ConversationState;
  [field: string]: unknown;
}

export interface SessionStore {
  get(key: string): Promise<Session>;
  set(key: string, session: Session): Promise<void>;
  delete(key: string): Promise<void>;
}

export const DEFAULT_SESSION_TTL = 60 * 60;

/** Updates without a chat (inline queries, poll answers) use the user's own key. */
export const sessionKey = (chatId: number | null, userId: number | null) =>
  `session:${chatId ?? `u${userId ?? 0}`}:${userId ?? 0}`;

/** Drops undefined fields, so `setState({ conv: undefined })` really removes the conversation. */
export const cleanSession = (s: Session): Session =>
  Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined)) as Session;

/** For tests and local experiments. */
export class MemorySessionStore implements SessionStore {
  readonly data = new Map<string, Session>();
  async get(key: string) { return { ...(this.data.get(key) ?? {}) }; }
  async set(key: string, s: Session) {
    const c = cleanSession(s);
    if (Object.keys(c).length) this.data.set(key, c);
    else this.data.delete(key);
  }
  async delete(key: string) { this.data.delete(key); }
}
