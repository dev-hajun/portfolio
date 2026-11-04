'use client';

import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="container content-state" role="alert">
        <h1>페이지를 표시하지 못했습니다.</h1>
        <button className="button" onClick={() => window.location.reload()}>
          새로고침
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
