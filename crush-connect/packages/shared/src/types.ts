export type PartnerRole = "owner" | "partner" | "guest";

export interface DesignVersion {
  id: string;
  createdAt: string;
  authorId: string;
  summary: string;
}

export interface NotificationPreference {
  channel: "push" | "email" | "sms";
  enabled: boolean;
  reminderHour?: number;
}
