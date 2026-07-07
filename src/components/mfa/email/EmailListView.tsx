import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type EmailListViewProps = {
  emailListManager: any;
};

export const EmailListView: React.FC<EmailListViewProps> = ({
  emailListManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (emailListManager.screen.texts ?? {}) as Record<string, string>;
  const enrolledEmails: string[] = emailListManager.user?.enrolledPhoneNumbers ?? [];

  const handleBackAction = async () => {
    setSubmitting(true);
    try {
      await emailListManager.backAction();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelect = async (index: number) => {
    setSubmitting(true);
    try {
      await emailListManager.selectMfaEmail({ index });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={emailListManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Choose an email"}
      subtitle={texts.description}
      errors={emailListManager.transaction.errors}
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
      {enrolledEmails.length > 0 ? (
        <ul className="space-y-3">
          {enrolledEmails.map((email, index) => (
            <li key={index}>
              <Button
                variant="secondary"
                onClick={() => handleSelect(index)}
                disabled={submitting}
              >
                {email}
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No emails enrolled.</p>
      )}
    </AuthScreen>
  );
};
