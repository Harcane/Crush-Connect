import { z } from "zod";

export const invitationChannelSchema = z.enum(["email", "sms", "discord", "link"]);

export const createInvitationSchema = z.object({
  partnerName: z.string().min(1).max(100),
  channels: z.array(invitationChannelSchema).min(1),
  customMessage: z.string().max(300).optional()
});

export const acceptInvitationSchema = z.object({
  token: z.string(),
  profile: z.object({
    displayName: z.string().min(2).max(80),
    avatarUrl: z.string().url().optional()
  })
});

export type InvitationChannel = z.infer<typeof invitationChannelSchema>;
