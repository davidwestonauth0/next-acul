import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type SMSListViewProps = {
  smsListManager: any;
};

export const SMSListView: React.FC<SMSListViewProps> = ({ smsListManager }) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (smsListManager.screen.texts ?? {}) as Record<string, string>;
  const enrolledPhoneNumbers = smsListManager.user?.enrolledPhoneNumbers ?? [];

  const handleBackAction = async () => {
    setSubmitting(true);
    try {
      await smsListManager.backAction();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelect = async (id: string | number) => {
    setSubmitting(true);
    try {
      await smsListManager.selectPhoneNumber({ index: id });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={smsListManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Choose a phone number"}
      subtitle={texts.description}
      errors={smsListManager.transaction.errors}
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
      {enrolledPhoneNumbers.length > 0 ? (
        <ul className="space-y-3">
          {enrolledPhoneNumbers.map((item: any) => (
            <li key={item.id ?? item.index}>
              <Button
                variant="secondary"
                onClick={() => handleSelect(item.id ?? item.index)}
                disabled={submitting}
              >
                {item.phoneNumber}
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No phone numbers enrolled.</p>
      )}
    </AuthScreen>
  );
};
