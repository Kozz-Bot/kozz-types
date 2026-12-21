export * from './introduction';
export * from './proxy';
export * from './deleteMessage';
export * from './Entities';
export * from './interactive';
export * from './whatsapp';

export type MediaTransportType = 'b64' | 'url';

export type Media = {
	/** Request original video sound when converting to a sticker; false strips sound. */
	stickerSound?: boolean;
	/** Downloaded sound belonging to this sticker (independent encrypted media). */
	stickerAudio?: Media;
	/** Audio as a WhatsApp voice note; supported for Opus in Ogg. */
	asVoiceNote?: boolean;
	data: Base64;
	fileName: string | null;
	sizeInBytes: number | null;
	duration: number | null;
	mimeType: string;
	transportType: MediaTransportType;
	stickerTags: string[] | undefined;
};

export type ContactID = string;
export type BoundaryID = string;
export type ChatID = string;

export type ContactPayload = {
	/** False fields below are unknown unless the corresponding flag is true. */
	contactFactsKnown?: { blocked: boolean; saved: boolean; privateName: boolean };
	/**
	 * Name the contact choose to display publicly
	 */
	publicName: string;
	/**
	 * Name the host user give to the contact
	 */
	privateName: string;
	id: string;
	isBlocked: boolean;
	/**
	 * If the host account has added the contact
	 */
	hostAdded: boolean;
	/**
	 * If the contact is a group or a single person
	 */
	isGroup: boolean;
	/**
	 * If the contact belongs to the host account.
	 */
	isHostAccount: boolean;
};

export type PrivateChatSummary = {
	id: ChatID;
	name: string;
};

type Base64 = string;

export type GroupChat = {
	id: string;
	owner: string;
	name: string;
	memberCount: number;
	description: string;
	community: string | null;
	participants: {
		id: string;
		admin: boolean;
	}[];
	unreadCount: number;
};
