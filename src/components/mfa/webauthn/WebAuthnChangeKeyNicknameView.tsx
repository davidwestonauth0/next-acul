import React, { ChangeEvent, useState } from "react";
import { AuthScreen, Button, Input } from "../../ui";

type WebAuthnChangeKeyNicknameViewProps = {
  webauthnChangeKeyNicknameManager: any;
};

export const WebAuthnChangeKeyNicknameView: React.FC<WebAuthnChangeKeyNicknameViewProps> = ({
  webauthnChangeKeyNicknameManager,
}) => {
  const texts = (webauthnChangeKeyNicknameManager.screen.texts ?? {}) as Record<string, string>;
  const currentNickname = webauthnChangeKeyNicknameManager.screen.data?.nickname ?? "";
  const [submitting, setSubmitting] = useState(false);
  const [newNickname, setNewNickname] = useState<string>(currentNickname);

  const handleNicknameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setNewNickname(event.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await webauthnChangeKeyNicknameManager.continueWithNewNickname({ nickname: newNickname });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnChangeKeyNicknameManager}
      eyebrow={texts.logoAltText ?? "Security key"}
      title={texts.title ?? "Rename your security key"}
      subtitle={
        texts.description ??
        `Update the nickname for your security key. The current nickname is "${currentNickname || "Unknown"}".`
      }
      errors={webauthnChangeKeyNicknameManager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          name="current-nickname"
          label={texts.currentNicknameLabel ?? "Current nickname"}
          type="text"
          value={currentNickname}
          disabled
          readOnly
        />
        <Input
          name="nickname"
          label={texts.newNicknameLabel ?? "New nickname"}
          type="text"
          value={newNickname}
          onChange={handleNicknameChange}
          placeholder={texts.newNicknamePlaceholder ?? "Enter a new nickname"}
          autoFocus
          required
          disabled={submitting}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Save nickname"}
        </Button>
      </form>
    </AuthScreen>
  );
};
