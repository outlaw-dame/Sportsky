import { Block, Navbar, Page } from 'framework7-react';
export function TodayPage() {
  return <Page name="today"><Navbar title="Today" large /><Block strong inset><h1>Today</h1><p>Your local-first sports dashboard will surface live games, favorite teams, threads, sources, and spoiler-safe alerts.</p></Block></Page>;
}
