export type SportskyContentKind = 'micro_post' | 'micro_reply' | 'forum_thread' | 'forum_comment' | 'game_thread' | 'live_game_comment' | 'source_link' | 'prediction' | 'poll' | 'analysis_article' | 'highlight_reference' | 'official_update' | 'read_only_game_data';
export type InteractionModel = 'microblog' | 'forum' | 'live_thread' | 'prediction' | 'poll' | 'source' | 'article' | 'read_only_data';
export function interactionModelForKind(kind: SportskyContentKind): InteractionModel {
  switch (kind) {
    case 'micro_post': case 'micro_reply': return 'microblog';
    case 'forum_thread': case 'forum_comment': return 'forum';
    case 'game_thread': case 'live_game_comment': return 'live_thread';
    case 'prediction': return 'prediction';
    case 'poll': return 'poll';
    case 'source_link': case 'highlight_reference': case 'official_update': return 'source';
    case 'analysis_article': return 'article';
    case 'read_only_game_data': return 'read_only_data';
  }
}
