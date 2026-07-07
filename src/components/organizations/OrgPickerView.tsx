import React from "react";
import { AuthScreen } from "../ui";

type OrgPickerViewProps = {
  orgPickerManager: any;
  onContinue: (organization: string) => void;
};

export const OrgPickerView: React.FC<OrgPickerViewProps> = ({
  orgPickerManager,
  onContinue,
}) => {
  const firstOrgId = orgPickerManager.user?.organizations?.[0]?.organizationId ?? "";
  onContinue(firstOrgId);

  return (
    <AuthScreen
      manager={orgPickerManager}
      title="Selecting your organization"
      subtitle="One moment while we redirect you."
    >
      <div className="flex items-center justify-center py-6">
        <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin text-muted-foreground" />
      </div>
    </AuthScreen>
  );
};
