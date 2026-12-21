/** Resources are scoped by the signed Kozz namespace; callers enforce user permissions. */
export type SendPollRequest = { chatId: string; name: string; options: string[]; selectableCount?: number };
export type PresenceRequest = { action: 'available' | 'unavailable' } | {
	chatId: string; action: 'subscribe' | 'composing' | 'recording' | 'paused';
};
export type GroupManageRequest = { chatId: string } & (
	{ action: 'add' | 'remove' | 'promote' | 'demote'; participants: string[] } |
	{ action: 'description'; description: string | null } |
	{ action: 'setting'; setting: 'announcement' | 'restrict' | 'membership_approval_mode' |
		'allow_non_admin_sub_group_creation' | 'group_history' | 'allow_admin_reports' | 'no_frequently_forwarded'; enabled: boolean } |
	{ action: 'invite' | 'revoke_invite' }
);
export type StructuredMessageRequest = { chatId: string; quoteId?: string } & (
	{ type: 'location'; latitude: number; longitude: number; name?: string } |
	{ type: 'contact'; name: string; phone: string }
);
export type MessageVersionsRequest = { messageId: string; chatId?: string; limit?: number; beforeVersion?: number };
export type MessageVersion = {
	version: number; original: boolean; observedAt: number; editedAt: number | null;
	chatId: string; messageId: string; body: string; taggedConctactFriendlyBody: string;
	/** Protobuf Message bytes in base64, including the original media descriptors. */
	encodedMessage: string;
};
export type MessageSubmission = { chatId: string; messageId: string; status: 'accepted' | 'rejected' | 'uncertain' };
