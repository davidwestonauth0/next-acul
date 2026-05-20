import React, { useRef, useState } from "react";
import ResetPasswordInstance from "@auth0/auth0-acul-js/reset-password";
import { AuthScreen, Button, Input } from "../../../components/ui";

const ResetPassword: React.FC = () => {
  const [manager] = useState(() => new ResetPasswordInstance());
  const [submitting, setSubmitting] = useState(false);
  const [mismatch, setMismatch] = useState<string | null>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const username = manager.screen.data?.username ?? "";
  const policy = manager.transaction.passwordPolicy;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = passwordRef.current?.value ?? "";
    const confirm = confirmRef.current?.value ?? "";
    if (password !== confirm) {
      setMismatch(texts.passwordMismatchText ?? "Passwords don't match");
      return;
    }
    setMismatch(null);
    setSubmitting(true);
    try {
      await manager.resetPassword({ "password-reset": password, "re-enter-password": confirm });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      eyebrow={username || (texts.logoAltText ?? "Account recovery")}
      title={texts.title ?? "Set a new password"}
      subtitle={texts.description}
      errors={manager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={passwordRef}
          name="password"
          type="password"
          label={texts.passwordSecurityText ?? texts.passwordPlaceholder ?? "New password"}
          autoComplete="new-password"
          autoFocus
          required
          minLength={policy?.minLength}
          disabled={submitting}
          hint={policy?.minLength ? `Minimum ${policy.minLength} characters` : undefined}
        />
        <Input
          ref={confirmRef}
          name="confirm-password"
          type="password"
          label={texts.reEnterpasswordPlaceholder ?? "Confirm new password"}
          autoComplete="new-password"
          required
          disabled={submitting}
          error={mismatch ?? undefined}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Reset password"}
        </Button>
      </form>
    </AuthScreen>
  );
};

export default ResetPassword;
