type DevLead = {
  id: string;
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budgetRange?: string;
  timeline?: string;
  message: string;
  status: "NEW" | "CONTACTED" | "WON" | "LOST" | "ARCHIVED";
  source: string;
  createdAt: string;
  updatedAt: string;
};

const globalStore = globalThis as unknown as {
  haniaDevLeads?: DevLead[];
};

export function getDevLeads() {
  globalStore.haniaDevLeads ||= [];
  return globalStore.haniaDevLeads;
}

export function addDevLead(lead: Omit<DevLead, "id" | "createdAt" | "updatedAt">) {
  const now = new Date().toISOString();
  const item = {
    ...lead,
    id: `dev-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  getDevLeads().unshift(item);
  return item;
}

export function updateDevLeadStatus(id: string, status: DevLead["status"]) {
  const lead = getDevLeads().find((item) => item.id === id);
  if (!lead) return null;
  lead.status = status;
  lead.updatedAt = new Date().toISOString();
  return lead;
}

export function deleteDevLead(id: string) {
  const leads = getDevLeads();
  const index = leads.findIndex((item) => item.id === id);
  if (index < 0) return false;
  leads.splice(index, 1);
  return true;
}
