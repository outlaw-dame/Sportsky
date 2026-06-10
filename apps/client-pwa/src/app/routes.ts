import type { Router } from 'framework7/types';
import { TodayPage } from '../pages/TodayPage';
import { LivePage } from '../pages/LivePage';
import { CommunitiesPage } from '../pages/CommunitiesPage';
import { WatchPage } from '../pages/WatchPage';
import { ProfilePage } from '../pages/ProfilePage';
import { GameHubPage } from '../pages/GameHubPage';
import { TeamHubPage } from '../pages/TeamHubPage';

export const routes: Router.RouteParameters[] = [
  { path: '/', component: TodayPage },
  { path: '/live/', component: LivePage },
  { path: '/communities/', component: CommunitiesPage },
  { path: '/watch/', component: WatchPage },
  { path: '/profile/', component: ProfilePage },
  { path: '/game/:gameId/', component: GameHubPage },
  { path: '/team/:teamId/', component: TeamHubPage }
];
