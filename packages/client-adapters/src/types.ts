import type { ProtocolSource } from '@sportsky/sportsky-core';
export interface ActionResult { ok: boolean; provider: ProtocolSource; remoteId?: string; error?: string; }
export interface CreateResult extends ActionResult { remoteUri?: string; }
export interface SearchQuery { text: string; limit?: number; }
export interface TimelineInput { limit?: number; cursor?: string; }
export interface MicroPost { id: string; provider: ProtocolSource; authorHandle: string; body: string; createdAt: string; sourceUri?: string; }
export interface MicroPostThread { root: MicroPost; replies: MicroPost[]; }
export interface CreateMicroPostInput { body: string; spoilerText?: string; visibility?: 'public' | 'unlisted' | 'followers' | 'private'; }
export interface ReplyInput extends CreateMicroPostInput { parentId: string; }
export interface LikeInput { postId: string; }
export interface RepostInput { postId: string; }
export interface QuoteInput extends CreateMicroPostInput { quotedPostId: string; }
export interface BookmarkInput { postId: string; }
export interface ForumCommunity { id: string; provider: ProtocolSource; name: string; title: string; }
export interface CommunityQuery { text?: string; limit?: number; }
export interface ForumThread { id: string; provider: ProtocolSource; communityId: string; title: string; body?: string; createdAt: string; }
export interface ForumThreadDetail extends ForumThread { comments: ForumComment[]; }
export interface ForumComment { id: string; parentId?: string; body: string; createdAt: string; }
export interface ThreadQuery { communityId?: string; text?: string; limit?: number; }
export interface CreateThreadInput { communityId: string; title: string; body?: string; url?: string; }
export interface CommentInput { threadId: string; parentId?: string; body: string; }
export interface VoteInput { id: string; direction: 'up' | 'down' | 'neutral'; }
export interface SaveInput { id: string; }
export interface ModerationInput { id: string; action: 'pin' | 'lock' | 'remove' | 'restore'; reason?: string; }
