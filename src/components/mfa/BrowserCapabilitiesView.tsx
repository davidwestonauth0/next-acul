import React from "react";
import { AuthScreen } from "../ui";

type BrowserCapabilitiesViewProps = {
  browserCapsManager: any;
  onContinue: () => void;
};

export const BrowserCapabilitiesView: React.FC<BrowserCapabilitiesViewProps> = ({
  browserCapsManager,
  onContinue,
}) => {
  onContinue();

  return (
    <AuthScreen
      manager={browserCapsManager}
      title="Checking your browser"
      subtitle="One moment while we verify your device."
    >
      <div className="flex items-center justify-center py-6">
        <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin text-muted-foreground" />
      </div>
    </AuthScreen>
  );
};
