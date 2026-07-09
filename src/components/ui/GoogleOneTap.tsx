import { useEffect, useRef } from "react";

export type GoogleOneTapConfig = {
  client_id: string;
  nonce: string;
  context?: string;
  itp_support?: boolean;
  auto_select?: boolean;
  cancel_on_tap_outside?: boolean;
};

type GoogleOneTapProps = {
  config: GoogleOneTapConfig | null | undefined;
  onCredential: (credential: string) => void;
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: Record<string, unknown>) => void;
          prompt: () => void;
          cancel: () => void;
        };
      };
    };
  }
}

const GSI_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

let gsiScriptPromise: Promise<void> | null = null;

function loadGsiScript(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (gsiScriptPromise) return gsiScriptPromise;

  gsiScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("Failed to load Google Identity Services")));
      return;
    }
    const script = document.createElement("script");
    script.src = GSI_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Identity Services"));
    document.head.appendChild(script);
  });

  return gsiScriptPromise;
}

// Renders nothing — just loads the Google Identity Services script (when a
// config is supplied) and drives the One Tap prompt lifecycle.
export const GoogleOneTap: React.FC<GoogleOneTapProps> = ({ config, onCredential }) => {
  const onCredentialRef = useRef(onCredential);
  onCredentialRef.current = onCredential;

  useEffect(() => {
    if (!config) return;
    let cancelled = false;

    loadGsiScript()
      .then(() => {
        if (cancelled || !window.google) return;
        window.google.accounts.id.initialize({
          client_id: config.client_id,
          nonce: config.nonce,
          context: config.context,
          itp_support: config.itp_support,
          auto_select: config.auto_select,
          cancel_on_tap_outside: config.cancel_on_tap_outside,
          callback: (response: { credential: string }) => onCredentialRef.current(response.credential),
        });
        window.google.accounts.id.prompt();
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      cancelled = true;
      window.google?.accounts.id.cancel();
    };
  }, [config?.client_id, config?.nonce]);

  return null;
};
