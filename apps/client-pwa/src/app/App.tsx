import { App as F7App, Link, Panel, Tab, Tabs, View, Views } from 'framework7-react';
import { HomeSimple, ProfileCircle, Search, Trophy, Tv } from 'iconoir-react';
import { f7Params } from './f7';

export function App() {
  return (
    <F7App {...f7Params}>
      <Panel left cover>
        <View>
          <div className="sportsky-panel">
            <h2>Sportsky</h2>
            <p>Local-first sports social client.</p>
          </div>
        </View>
      </Panel>
      <Views tabs className="safe-areas">
        <View id="today-view" main tab tabActive url="/" />
        <View id="live-view" tab url="/live/" />
        <View id="communities-view" tab url="/communities/" />
        <View id="watch-view" tab url="/watch/" />
        <View id="profile-view" tab url="/profile/" />
      </Views>
      <Tabs>
        <Tab id="today-tab" tabActive />
        <Tab id="live-tab" />
        <Tab id="communities-tab" />
        <Tab id="watch-tab" />
        <Tab id="profile-tab" />
      </Tabs>
      <div className="toolbar toolbar-bottom tabbar sportsky-tabbar">
        <div className="toolbar-inner">
          <Link tabLink="#today-view" tabLinkActive text="Today" aria-label="Today"><HomeSimple aria-hidden="true" /></Link>
          <Link tabLink="#live-view" text="Live" aria-label="Live"><Trophy aria-hidden="true" /></Link>
          <Link tabLink="#communities-view" text="Communities" aria-label="Communities"><Search aria-hidden="true" /></Link>
          <Link tabLink="#watch-view" text="Watch" aria-label="Watch"><Tv aria-hidden="true" /></Link>
          <Link tabLink="#profile-view" text="Profile" aria-label="Profile"><ProfileCircle aria-hidden="true" /></Link>
        </div>
      </div>
    </F7App>
  );
}
