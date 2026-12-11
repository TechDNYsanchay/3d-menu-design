"use client";
import { Component, type ReactNode } from "react";

/** Keeps a renderer crash inside the stage: the page, scroll and panels keep working on the fallback. */
export default class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error) {
    window.dispatchEvent(new CustomEvent("sobo:error", { detail: `stage: ${error.message}` }));
  }
  render() {
    return this.state.error ? this.props.fallback : this.props.children;
  }
}
