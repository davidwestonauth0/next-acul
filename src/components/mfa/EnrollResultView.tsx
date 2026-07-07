import React from "react";
import { AuthScreen } from "../ui";

type EnrollResultViewProps = {
  enrollResultManager: any;
};

export const EnrollResultView: React.FC<EnrollResultViewProps> = ({
  enrollResultManager,
}) => {
  const texts = (enrollResultManager.screen.texts ?? {}) as Record<string, string>;
  return (
    <AuthScreen
      manager={enrollResultManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Enrollment complete"}
      subtitle={texts.description}
      errors={enrollResultManager.transaction.errors}
    >
      <p className="text-sm text-muted-foreground">
        {texts.helpText ?? "You can close this window and continue signing in."}
      </p>
    </AuthScreen>
  );
};
