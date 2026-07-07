import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type PushListViewProps = {
  pushListManager: any;
};

export const PushListView: React.FC<PushListViewProps> = ({
  pushListManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (pushListManager.screen.texts ?? {}) as Record<string, string>;
  const enrolledDevices = pushListManager.user?.enrolledDevices ?? [];

  const handleBackAction = async () => {
    setSubmitting(true);
    try {
      await pushListManager.goBack();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelect = async (deviceIndex: number) => {
    setSubmitting(true);
    try {
      await pushListManager.selectMfaPushDevice({ deviceIndex });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={pushListManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Choose a device"}
      subtitle={texts.description}
      errors={pushListManager.transaction.errors}
      footer={
        <button
          type="button"
          onClick={handleBackAction}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.backText ?? "Back"}
        </button>
      }
    >
      {enrolledDevices.length > 0 ? (
        <ul className="space-y-3">
          {enrolledDevices.map((item: any) => (
            <li key={item.index}>
              <Button
                variant="secondary"
                onClick={() => handleSelect(item.index)}
                disabled={submitting}
              >
                {item.device}
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No devices enrolled.</p>
      )}
    </AuthScreen>
  );
};
