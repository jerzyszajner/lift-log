import { Component } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import type { ReactNode } from "react";
import styles from "./ErrorBoundary.module.css";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.screen}>
          <EmptyState
            icon={<TriangleAlert />}
            title="Something went wrong"
            description="Reload the page and try again."
          >
            <Button onClick={this.handleReload}>Reload</Button>
          </EmptyState>
        </div>
      );
    }

    return this.props.children;
  }
}
