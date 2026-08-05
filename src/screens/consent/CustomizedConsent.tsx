import React, { useState } from "react";
import CustomizedConsentInstance from "@auth0/auth0-acul-js/customized-consent";
import { AuthScreen, Button } from "../../components/ui";
import { AuthorizationDetailCard } from "./AuthorizationDetail";

const CustomizedConsent: React.FC = () => {
  const [manager] = useState(() => new CustomizedConsentInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState<"accept" | "deny" | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const pickText = (...vals: Array<string | undefined | null>): string | undefined =>
    vals.find((v): v is string => !!v && v.trim().length > 0);
  const scopes = (manager.screen.scopes ?? [])
    .map((s) => ({ ...s, label: pickText(s.description, s.value) }))
    .filter((s) => !!s.label);
  const details = (manager.screen.authorizationDetails ?? []).filter(
    (d) => d && Object.keys(d).length > 0,
  );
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
      manager={manager}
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
            {scopes.map((scope, i) => (
              <li key={scope.value || i} className="px-4 py-3 text-sm">
                {scope.label}
              </li>
            ))}
          </ul>
        </>
      )}
      {details.length > 0 && (
        <>
          <p className="acul-label">{texts.authorizationDetailsText ?? "Authorisation details"}</p>
          <div className="mb-2">
            {details.map((detail, i) => (
              <AuthorizationDetailCard
                key={i}
                detail={detail as unknown as Record<string, unknown>}
              />
            ))}
          </div>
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
