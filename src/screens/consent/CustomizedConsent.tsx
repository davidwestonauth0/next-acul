import React, { useState } from "react";
import CustomizedConsentInstance from "@auth0/auth0-acul-js/customized-consent";
import { AuthScreen, Button } from "../../components/ui";

const CustomizedConsent: React.FC = () => {
  const [manager] = useState(() => new CustomizedConsentInstance());
  const [submitting, setSubmitting] = useState<"accept" | "deny" | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const scopes = manager.screen.scopes ?? [];
  const details = manager.screen.authorizationDetails ?? [];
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
      title={texts.title ?? `${clientName} is requesting permission`}
      subtitle={texts.description ?? "Please review the request before continuing."}
      errors={manager.transaction.errors}
      size="lg"
    >
      {scopes.length > 0 && (
        <>
          <p className="acul-label">{texts.scopesText ?? "Permissions"}</p>
          <ul className="rounded border border-border bg-card mb-5 divide-y divide-border">
            {scopes.map((scope) => (
              <li key={scope.value} className="px-4 py-3 text-sm">
                {scope.description ?? scope.value}
              </li>
            ))}
          </ul>
        </>
      )}
      {details.length > 0 && (
        <>
          <p className="acul-label">{texts.authorizationDetailsText ?? "Authorisation details"}</p>
          <ul className="rounded border border-border bg-card mb-5 divide-y divide-border">
            {details.map((detail, i) => (
              <li key={i} className="px-4 py-3 text-sm">
                <pre className="font-mono text-xs text-muted-foreground whitespace-pre-wrap break-words">
                  {JSON.stringify(detail, null, 2)}
                </pre>
              </li>
            ))}
          </ul>
        </>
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

export default CustomizedConsent;
