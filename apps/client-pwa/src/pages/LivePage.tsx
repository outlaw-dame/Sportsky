import { Block, Navbar, Page } from 'framework7-react';
export function LivePage() {
  return <Page name="live"><Navbar title="Live" large /><Block strong inset><h1>Live</h1><p>Real-time microblog-style sports reactions from configured providers will appear here.</p></Block></Page>;
}
