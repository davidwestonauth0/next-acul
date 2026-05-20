import React, { useState } from "react";
import ConsentInstance from "@auth0/auth0-acul-js/consent";
import { AuthScreen, Button } from "../../components/ui";

const Consent: React.FC = () => {
  const [manager] = useState(() => new ConsentInstance());
  const [submitting, setSubmitting] = useState<"accept" | "deny" | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const scopes = manager.screen.scopes ?? [];
  const hideScopes = manager.screen.hideScopes;
  const clientName = (manager.client as { name?: string }).name ?? "this application";

  const submit = async (action: "accept" | "deny") => {
    setSubmitting(action);
    try {
      if (action === "accept") await manager.accept();
      else await manager.deny();
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AuthScreen
      eyebrow={texts.logoAltText ?? "Authorise access"}
      title={texts.title ?? `${clientName} would like to access your account`}
      subtitle={texts.description ?? "Review the permissions below before continuing."}
      errors={manager.transaction.errors}
      size="lg"
    >
      {!hideScopes && scopes.length > 0 && (
        <ul className="rounded border border-border bg-card mb-6 divide-y divide-border">
          {scopes.map((scope) => (
            <li key={scope.value} className="px-4 py-3 text-sm">
              <div className="font-medium text-foreground">
                {scope.description ?? scope.value}
              </div>
              {scope.description && scope.value !== scope.description && (
                <div className="text-xs text-muted-foreground mt-1 font-mono">
                  {scope.value}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="space-y-2.5">
        <Button onClick={() => submit("accept")} loading={submitting === "accept"} disabled={!!submitting}>
          {texts.acceptButtonText ?? "Allow access"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => submit("deny")}
          loading={submitting === "deny"}
          disabled={!!submitting}
        >
          {texts.declineButtonText ?? "Deny"}
        </Button>
      </div>
    </AuthScreen>
  );
};

export default Consent;
