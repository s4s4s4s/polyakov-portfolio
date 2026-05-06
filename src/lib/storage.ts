/**
 * Simple storage layer used as a future-extension point.
 *
 * Right now nothing in the app actually persists leads — `/api/contact`
 * forwards the form payload straight into Telegram and forgets it.
 *
 * When (and if) a real client cabinet, lead history, or referral program is
 * introduced, the in-memory adapter below should be swapped for a
 * Postgres / KV / Upstash-backed implementation behind the same interface.
 *
 * Do NOT import this from `route.ts` until persistence is genuinely needed —
 * having an in-memory store in production would silently lose data on the
 * first cold start.
 */

export type Lead = {
  id: string;
  name: string;
  contact: string;
  message: string;
  ip?: string;
  userAgent?: string;
  createdAt: string;
};

export type LeadInput = Omit<Lead, "id" | "createdAt">;

export interface Storage {
  saveLead(input: LeadInput): Promise<Lead>;
  listLeads(limit?: number): Promise<readonly Lead[]>;
  getLeadById(id: string): Promise<Lead | null>;
}

class InMemoryStorage implements Storage {
  private readonly leads: Lead[] = [];

  async saveLead(input: LeadInput): Promise<Lead> {
    const lead: Lead = {
      ...input,
      id: globalThis.crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this.leads.unshift(lead);
    return lead;
  }

  async listLeads(limit?: number): Promise<readonly Lead[]> {
    if (limit === undefined) return [...this.leads];
    return this.leads.slice(0, Math.max(0, limit));
  }

  async getLeadById(id: string): Promise<Lead | null> {
    return this.leads.find((lead) => lead.id === id) ?? null;
  }
}

let instance: Storage | null = null;

export function getStorage(): Storage {
  if (!instance) {
    instance = new InMemoryStorage();
  }
  return instance;
}
