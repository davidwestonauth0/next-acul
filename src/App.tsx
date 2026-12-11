import React, { useEffect, Suspense } from "react";
import { getCurrentScreen } from "@auth0/auth0-acul-js";
import { BrandProvider } from "./branding/BrandProvider";
import { ExperimentDebugWidget } from "./components/ui/ExperimentDebugWidget";
import "./index.css";

const AAD_EDGE_SCRIPT_SRC =
  "https://aad-edge.demotime.dev/v1/a-7eb199d98ffce234.js";

function loadAadEdgeScript() {
  if (document.querySelector(`script[src="${AAD_EDGE_SCRIPT_SRC}"]`)) return;

  const script = document.createElement("script");
  script.src = AAD_EDGE_SCRIPT_SRC;
  script.integrity =
    "sha384-frGZ2Y/84jSCNMd+r4Q7PCWW5srxyIgaX++vjRDO4RjHCeIQVXyy7bSP3jVqaK+o";
  script.crossOrigin = "anonymous";
  script.defer = true;
  script.setAttribute("data-key", "aad_pk_49Iw5JKOHONcLFG2uitV2Y");
  document.head.appendChild(script);
}

const lazyDefault = <T,>(
  loader: () => Promise<{ default: React.ComponentType<T> }>
) => React.lazy(loader);

const screens = {
  // Login / Identifier
  "login-id": lazyDefault(() => import("./screens/LoginId")),
  login: lazyDefault(() => import("./screens/Login")),
  "login-password": lazyDefault(() => import("./screens/LoginPassword")),
  "login-email-verification": lazyDefault(
    () => import("./screens/email-verification/LoginEmailVerification")
  ),
  "email-identifier-challenge": lazyDefault(
    () => import("./screens/VerifyEmail")
  ),
  "phone-identifier-challenge": lazyDefault(
    () => import("./screens/VerifyPhone")
  ),
  "phone-identifier-enrollment": lazyDefault(
    () => import("./screens/PhoneIdentifierEnrollment")
  ),
  "login-passwordless-email-code": lazyDefault(
    () => import("./screens/PasswordlessEmail")
  ),
  "login-passwordless-sms-otp": lazyDefault(
    () => import("./screens/PasswordlessSms")
  ),
  "email-otp-challenge": lazyDefault(
    () => import("./screens/EmailOtpChallenge")
  ),
  "interstitial-captcha": lazyDefault(
    () => import("./screens/InterstitialCaptcha")
  ),

  // Signup
  signup: lazyDefault(() => import("./screens/Signup")),
  "signup-id": lazyDefault(() => import("./screens/SignupId")),
  "signup-password": lazyDefault(() => import("./screens/SignupPassword")),
  confirmation: lazyDefault(() => import("./screens/Confirmation")),

  // Reset password
  "reset-password": lazyDefault(
    () => import("./screens/reset-password/ResetPassword")
  ),
  "reset-password-request": lazyDefault(
    () => import("./screens/reset-password/ResetPasswordRequest")
  ),
  "reset-password-email": lazyDefault(
    () => import("./screens/reset-password/ResetPasswordEmail")
  ),
  "reset-password-success": lazyDefault(
    () => import("./screens/reset-password/ResetPasswordSuccess")
  ),
  "reset-password-error": lazyDefault(
    () => import("./screens/reset-password/ResetPasswordError")
  ),

  // Email verification result
  "email-verification-result": lazyDefault(
    () => import("./screens/email-verification/EmailVerificationResult")
  ),

  // Logout
  logout: lazyDefault(() => import("./screens/logout/Logout")),
  "logout-aborted": lazyDefault(() => import("./screens/logout/LogoutAborted")),
  "logout-complete": lazyDefault(
    () => import("./screens/logout/LogoutComplete")
  ),

  // Consent
  consent: lazyDefault(() => import("./screens/consent/Consent")),
  "customized-consent": lazyDefault(
    () => import("./screens/consent/CustomizedConsent")
  ),
  "pending-consent": lazyDefault(
    () => import("./screens/consent/PendingConsent")
  ),

  // Brute-force protection
  "brute-force-protection-unblock": lazyDefault(
    () => import("./screens/brute-force/Unblock")
  ),
  "brute-force-protection-unblock-failure": lazyDefault(
    () => import("./screens/brute-force/UnblockFailure")
  ),
  "brute-force-protection-unblock-success": lazyDefault(
    () => import("./screens/brute-force/UnblockSuccess")
  ),

  // Organizations
  "organization-selection": lazyDefault(
    () => import("./screens/organizations/OrgSelect")
  ),
  "organization-picker": lazyDefault(
    () => import("./screens/organizations/OrgPicker")
  ),
  "accept-invitation": lazyDefault(
    () => import("./screens/organizations/AcceptOrgInvite")
  ),

  // Redeem ticket
  "redeem-ticket": lazyDefault(() => import("./screens/RedeemTicket")),

  // Device code
  "device-code-activation": lazyDefault(
    () => import("./screens/device-code/DeviceCodeActivation")
  ),
  "device-code-activation-allowed": lazyDefault(
    () => import("./screens/device-code/DeviceCodeActivationAllowed")
  ),
  "device-code-activation-denied": lazyDefault(
    () => import("./screens/device-code/DeviceCodeActivationDenied")
  ),
  "device-code-confirmation": lazyDefault(
    () => import("./screens/device-code/DeviceCodeConfirmation")
  ),

  // Passkey
  "passkey-enrollment": lazyDefault(
    () => import("./screens/passkey/PasskeyEnrollment")
  ),
  "passkey-enrollment-local": lazyDefault(
    () => import("./screens/passkey/PasskeyEnrollmentLocal")
  ),

  // MFA
  "mfa-detect-browser-capabilities": lazyDefault(
    () => import("./screens/mfa/BrowserCapabilities")
  ),
  "mfa-login-options": lazyDefault(
    () => import("./screens/mfa/ChallengeOptions")
  ),
  "mfa-enroll-result": lazyDefault(() => import("./screens/mfa/EnrollResult")),
  "mfa-begin-enroll-options": lazyDefault(
    () => import("./screens/mfa/BeginEnrollOptions")
  ),
  "mfa-email-challenge": lazyDefault(
    () => import("./screens/mfa/email/EmailChallenge")
  ),
  "mfa-email-list": lazyDefault(() => import("./screens/mfa/email/EmailList")),
  "mfa-otp-enrollment-qr": lazyDefault(
    () => import("./screens/mfa/otp/OTPEnrollQR")
  ),
  "mfa-otp-enrollment-code": lazyDefault(
    () => import("./screens/mfa/otp/OTPEnrollCode")
  ),
  "mfa-otp-challenge": lazyDefault(
    () => import("./screens/mfa/otp/OTPChallenge")
  ),
  "mfa-sms-enrollment": lazyDefault(
    () => import("./screens/mfa/sms/SMSEnroll")
  ),
  "mfa-voice-enrollment": lazyDefault(
    () => import("./screens/mfa/voice/VoiceEnroll")
  ),
  "mfa-phone-enrollment": lazyDefault(
    () => import("./screens/mfa/phone/PhoneEnroll")
  ),
  "mfa-recovery-code-enrollment": lazyDefault(
    () => import("./screens/mfa/recovery-code/RecoveryCodeEnrollment")
  ),
  "mfa-recovery-code-challenge": lazyDefault(
    () => import("./screens/mfa/recovery-code/RecoveryCodeChallenge")
  ),
  "mfa-recovery-code-challenge-new-code": lazyDefault(
    () =>
      import("./screens/mfa/recovery-code-new/RecoveryCodeChallengeNewCode")
  ),
  "mfa-country-codes": lazyDefault(
    () => import("./screens/mfa/sms/SMSCountryCodes")
  ),
  "mfa-sms-challenge": lazyDefault(
    () => import("./screens/mfa/sms/SMSChallenge")
  ),
  "mfa-voice-challenge": lazyDefault(
    () => import("./screens/mfa/voice/VoiceChallenge")
  ),
  "mfa-phone-challenge": lazyDefault(
    () => import("./screens/mfa/phone/PhoneChallenge")
  ),
  "mfa-sms-list": lazyDefault(() => import("./screens/mfa/sms/SMSList")),
  "mfa-push-welcome": lazyDefault(
    () => import("./screens/mfa/push/PushWelcome")
  ),
  "mfa-push-enrollment-qr": lazyDefault(
    () => import("./screens/mfa/push/PushEnrollQR")
  ),
  "mfa-push-challenge-push": lazyDefault(
    () => import("./screens/mfa/push/PushChallenge")
  ),
  "mfa-push-list": lazyDefault(() => import("./screens/mfa/push/PushList")),

  // WebAuthn
  "mfa-webauthn-roaming-enrollment": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnRoamingEnrollment")
  ),
  "mfa-webauthn-roaming-challenge": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnRoamingChallenge")
  ),
  "mfa-webauthn-platform-enrollment": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnPlatformEnrollment")
  ),
  "mfa-webauthn-platform-challenge": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnPlatformChallenge")
  ),
  "mfa-webauthn-error": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnError")
  ),
  "mfa-webauthn-not-available-error": lazyDefault(
    () => import("./screens/mfa/webauthn-not-available/WebAuthnNotAvailable")
  ),
  "mfa-webauthn-enrollment-success": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnEnrollmentSuccess")
  ),
  "mfa-webauthn-change-key-nickname": lazyDefault(
    () => import("./screens/mfa/webauthn/WebAuthnChangeKeyNickname")
  ),

  // Reset-password MFA
  "reset-password-mfa-email-challenge": lazyDefault(
    () => import("./screens/reset-password/mfa/email/EmailChallenge")
  ),
  "reset-password-mfa-otp-challenge": lazyDefault(
    () => import("./screens/reset-password/mfa/otp/OTPChallenge")
  ),
  "reset-password-mfa-push-challenge-push": lazyDefault(
    () => import("./screens/reset-password/mfa/push/PushChallenge")
  ),
  "reset-password-mfa-sms-challenge": lazyDefault(
    () => import("./screens/reset-password/mfa/sms/SMSChallenge")
  ),
  "reset-password-mfa-phone-challenge": lazyDefault(
    () => import("./screens/reset-password/mfa/phone/PhoneChallenge")
  ),
  "reset-password-mfa-voice-challenge": lazyDefault(
    () => import("./screens/reset-password/mfa/voice/VoiceChallenge")
  ),
  "reset-password-mfa-recovery-code-challenge": lazyDefault(
    () => import("./screens/reset-password/mfa/recovery-code/RecoveryCodeChallenge")
  ),
  "reset-password-mfa-webauthn-platform-challenge": lazyDefault(
    () =>
      import("./screens/reset-password/mfa/webauthn/WebAuthnPlatformChallenge")
  ),
  "reset-password-mfa-webauthn-roaming-challenge": lazyDefault(
    () =>
      import("./screens/reset-password/mfa/webauthn/WebAuthnRoamingChallenge")
  ),
} as const;

const Fallback = () => (
  <div className="min-h-screen flex items-center justify-center text-muted-foreground">
    <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
  </div>
);

const App: React.FC = () => {
  const [screen, setScreen] = React.useState<string>("login-id");

  useEffect(() => {
    loadAadEdgeScript();

    const current = getCurrentScreen();
    if (current) setScreen(current);
  }, []);

  const Screen =
    (screens as Record<string, React.LazyExoticComponent<React.ComponentType>>)[
      screen
    ] ?? screens["login-id"];

  return (
    <BrandProvider>
      <Suspense fallback={<Fallback />}>
        <Screen />
      </Suspense>
      <ExperimentDebugWidget />
    </BrandProvider>
  );
};

export default App;
