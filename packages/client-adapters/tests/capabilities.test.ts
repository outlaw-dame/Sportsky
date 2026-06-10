import { describe, expect, it } from 'vitest';
import { lemmyCapabilities, mastodonCapabilities } from '../src';
describe('provider capabilities', () => { it('does not pretend Mastodon is a forum provider', () => { expect(mastodonCapabilities.canMicroPost).toBe(true); expect(mastodonCapabilities.canForumPost).toBe(false); expect(mastodonCapabilities.canUpvote).toBe(false); }); it('does not pretend Lemmy is a microblog provider', () => { expect(lemmyCapabilities.canForumPost).toBe(true); expect(lemmyCapabilities.canMicroPost).toBe(false); expect(lemmyCapabilities.canUpvote).toBe(true); }); });
