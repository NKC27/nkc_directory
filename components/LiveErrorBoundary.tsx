'use client';

import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

/**
 * Keeps a failed Sanity live connection (for example a CORS block) from
 * taking down the page. The content is already server-rendered, so losing
 * live updates is safe: the page just stops refreshing on its own.
 */
export default class LiveErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Sanity live updates are unavailable:', error);
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}
