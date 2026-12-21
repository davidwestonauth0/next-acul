import React, { useEffect } from "react";
import { getCurrentScreen } from "@auth0/auth0-acul-js";
import { BrandProvider } from "./branding/BrandProvider";
import { ExperimentDebugWidget } from "./components/ui/ExperimentDebugWidget";
import "./index.css";

// Login / Identifier
import LoginId from "./screens/LoginId";
import Login from "./screens/Login";
import LoginPassword from "./screens/LoginPassword";
import LoginEmailVerification from "./screens/email-verification/LoginEmailVerification";
import VerifyEmail from "./screens/VerifyEmail";
import VerifyPhone from "./screens/VerifyPhone";
import PhoneIdentifierEnrollment from "./screens/PhoneIdentifierEnrollment";
import PasswordlessEmail from "./screens/PasswordlessEmail";
import PasswordlessSms from "./screens/PasswordlessSms";
import EmailOtpChallenge from "./screens/EmailOtpChallenge";
import InterstitialCaptcha from "./screens/InterstitialCaptcha";

// Signup
import Signup from "./screens/Signup";
import SignupId from "./screens/SignupId";
import SignupPassword from "./screens/SignupPassword";
import Confirmation from "./screens/Confirmation";

// Reset password
import ResetPassword from "./screens/reset-password/ResetPassword";
import ResetPasswordRequest from "./screens/reset-password/ResetPasswordRequest";
import ResetPasswordEmail from "./screens/reset-password/ResetPasswordEmail";
import ResetPasswordSuccess from "./screens/reset-password/ResetPasswordSuccess";
import ResetPasswordError from "./screens/reset-password/ResetPasswordError";

// Email verification result
import EmailVerificationResult from "./screens/email-verification/EmailVerificationResult";

// Logout
import Logout from "./screens/logout/Logout";
import LogoutAborted from "./screens/logout/LogoutAborted";
import LogoutComplete from "./screens/logout/LogoutComplete";

// Consent
import Consent from "./screens/consent/Consent";
import CustomizedConsent from "./screens/consent/CustomizedConsent";
import PendingConsent from "./screens/consent/PendingConsent";

// Brute-force protection
import Unblock from "./screens/brute-force/Unblock";
import UnblockFailure from "./screens/brute-force/UnblockFailure";
import UnblockSuccess from "./screens/brute-force/UnblockSuccess";

// Organizations
import OrgSelect from "./screens/organizations/OrgSelect";
import OrgPicker from "./screens/organizations/OrgPicker";
import AcceptOrgInvite from "./screens/organizations/AcceptOrgInvite";

// Redeem ticket
import RedeemTicket from "./screens/RedeemTicket";

// Device code
import DeviceCodeActivation from "./screens/device-code/DeviceCodeActivation";
import DeviceCodeActivationAllowed from "./screens/device-code/DeviceCodeActivationAllowed";
import DeviceCodeActivationDenied from "./screens/device-code/DeviceCodeActivationDenied";
import DeviceCodeConfirmation from "./screens/device-code/DeviceCodeConfirmation";

// Passkey
import PasskeyEnrollment from "./screens/passkey/PasskeyEnrollment";
import PasskeyEnrollmentLocal from "./screens/passkey/PasskeyEnrollmentLocal";

// MFA
import BrowserCapabilities from "./screens/mfa/BrowserCapabilities";
import ChallengeOptions from "./screens/mfa/ChallengeOptions";
import EnrollResult from "./screens/mfa/EnrollResult";
import BeginEnrollOptions from "./screens/mfa/BeginEnrollOptions";
import MfaEmailChallenge from "./screens/mfa/email/EmailChallenge";
import EmailList from "./screens/mfa/email/EmailList";
import OTPEnrollQR from "./screens/mfa/otp/OTPEnrollQR";
import OTPEnrollCode from "./screens/mfa/otp/OTPEnrollCode";
import MfaOTPChallenge from "./screens/mfa/otp/OTPChallenge";
import SMSEnroll from "./screens/mfa/sms/SMSEnroll";
import VoiceEnroll from "./screens/mfa/voice/VoiceEnroll";
import PhoneEnroll from "./screens/mfa/phone/PhoneEnroll";
import RecoveryCodeEnrollment from "./screens/mfa/recovery-code/RecoveryCodeEnrollment";
import MfaRecoveryCodeChallenge from "./screens/mfa/recovery-code/RecoveryCodeChallenge";
import RecoveryCodeChallengeNewCode from "./screens/mfa/recovery-code-new/RecoveryCodeChallengeNewCode";
import SMSCountryCodes from "./screens/mfa/sms/SMSCountryCodes";
import MfaSMSChallenge from "./screens/mfa/sms/SMSChallenge";
import MfaVoiceChallenge from "./screens/mfa/voice/VoiceChallenge";
import MfaPhoneChallenge from "./screens/mfa/phone/PhoneChallenge";
import SMSList from "./screens/mfa/sms/SMSList";
import PushWelcome from "./screens/mfa/push/PushWelcome";
import PushEnrollQR from "./screens/mfa/push/PushEnrollQR";
import MfaPushChallenge from "./screens/mfa/push/PushChallenge";
import PushList from "./screens/mfa/push/PushList";

// WebAuthn
import WebAuthnRoamingEnrollment from "./screens/mfa/webauthn/WebAuthnRoamingEnrollment";
import MfaWebAuthnRoamingChallenge from "./screens/mfa/webauthn/WebAuthnRoamingChallenge";
import WebAuthnPlatformEnrollment from "./screens/mfa/webauthn/WebAuthnPlatformEnrollment";
import MfaWebAuthnPlatformChallenge from "./screens/mfa/webauthn/WebAuthnPlatformChallenge";
import WebAuthnError from "./screens/mfa/webauthn/WebAuthnError";
import WebAuthnNotAvailable from "./screens/mfa/webauthn-not-available/WebAuthnNotAvailable";
import WebAuthnEnrollmentSuccess from "./screens/mfa/webauthn/WebAuthnEnrollmentSuccess";
import WebAuthnChangeKeyNickname from "./screens/mfa/webauthn/WebAuthnChangeKeyNickname";

// Reset-password MFA
import ResetPasswordMfaEmailChallenge from "./screens/reset-password/mfa/email/EmailChallenge";
import ResetPasswordMfaOTPChallenge from "./screens/reset-password/mfa/otp/OTPChallenge";
import ResetPasswordMfaPushChallenge from "./screens/reset-password/mfa/push/PushChallenge";
import ResetPasswordMfaSMSChallenge from "./screens/reset-password/mfa/sms/SMSChallenge";
import ResetPasswordMfaPhoneChallenge from "./screens/reset-password/mfa/phone/PhoneChallenge";
import ResetPasswordMfaVoiceChallenge from "./screens/reset-password/mfa/voice/VoiceChallenge";
import ResetPasswordMfaRecoveryCodeChallenge from "./screens/reset-password/mfa/recovery-code/RecoveryCodeChallenge";
import ResetPasswordMfaWebAuthnPlatformChallenge from "./screens/reset-password/mfa/webauthn/WebAuthnPlatformChallenge";
import ResetPasswordMfaWebAuthnRoamingChallenge from "./screens/reset-password/mfa/webauthn/WebAuthnRoamingChallenge";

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

const screens: Record<string, React.ComponentType> = {
  // Login / Identifier
  "login-id": LoginId,
  login: Login,
  "login-password": LoginPassword,
  "login-email-verification": LoginEmailVerification,
  "email-identifier-challenge": VerifyEmail,
  "phone-identifier-challenge": VerifyPhone,
  "phone-identifier-enrollment": PhoneIdentifierEnrollment,
  "login-passwordless-email-code": PasswordlessEmail,
  "login-passwordless-sms-otp": PasswordlessSms,
  "email-otp-challenge": EmailOtpChallenge,
  "interstitial-captcha": InterstitialCaptcha,

  // Signup
  signup: Signup,
  "signup-id": SignupId,
  "signup-password": SignupPassword,
  confirmation: Confirmation,

  // Reset password
  "reset-password": ResetPassword,
  "reset-password-request": ResetPasswordRequest,
  "reset-password-email": ResetPasswordEmail,
  "reset-password-success": ResetPasswordSuccess,
  "reset-password-error": ResetPasswordError,

  // Email verification result
  "email-verification-result": EmailVerificationResult,

  // Logout
  logout: Logout,
  "logout-aborted": LogoutAborted,
  "logout-complete": LogoutComplete,

  // Consent
  consent: Consent,
  "customized-consent": CustomizedConsent,
  "pending-consent": PendingConsent,

  // Brute-force protection
  "brute-force-protection-unblock": Unblock,
  "brute-force-protection-unblock-failure": UnblockFailure,
  "brute-force-protection-unblock-success": UnblockSuccess,

  // Organizations
  "organization-selection": OrgSelect,
  "organization-picker": OrgPicker,
  "accept-invitation": AcceptOrgInvite,

  // Redeem ticket
  "redeem-ticket": RedeemTicket,

  // Device code
  "device-code-activation": DeviceCodeActivation,
  "device-code-activation-allowed": DeviceCodeActivationAllowed,
  "device-code-activation-denied": DeviceCodeActivationDenied,
  "device-code-confirmation": DeviceCodeConfirmation,

  // Passkey
  "passkey-enrollment": PasskeyEnrollment,
  "passkey-enrollment-local": PasskeyEnrollmentLocal,

  // MFA
  "mfa-detect-browser-capabilities": BrowserCapabilities,
  "mfa-login-options": ChallengeOptions,
  "mfa-enroll-result": EnrollResult,
  "mfa-begin-enroll-options": BeginEnrollOptions,
  "mfa-email-challenge": MfaEmailChallenge,
  "mfa-email-list": EmailList,
  "mfa-otp-enrollment-qr": OTPEnrollQR,
  "mfa-otp-enrollment-code": OTPEnrollCode,
  "mfa-otp-challenge": MfaOTPChallenge,
  "mfa-sms-enrollment": SMSEnroll,
  "mfa-voice-enrollment": VoiceEnroll,
  "mfa-phone-enrollment": PhoneEnroll,
  "mfa-recovery-code-enrollment": RecoveryCodeEnrollment,
  "mfa-recovery-code-challenge": MfaRecoveryCodeChallenge,
  "mfa-recovery-code-challenge-new-code": RecoveryCodeChallengeNewCode,
  "mfa-country-codes": SMSCountryCodes,
  "mfa-sms-challenge": MfaSMSChallenge,
  "mfa-voice-challenge": MfaVoiceChallenge,
  "mfa-phone-challenge": MfaPhoneChallenge,
  "mfa-sms-list": SMSList,
  "mfa-push-welcome": PushWelcome,
  "mfa-push-enrollment-qr": PushEnrollQR,
  "mfa-push-challenge-push": MfaPushChallenge,
  "mfa-push-list": PushList,

  // WebAuthn
  "mfa-webauthn-roaming-enrollment": WebAuthnRoamingEnrollment,
  "mfa-webauthn-roaming-challenge": MfaWebAuthnRoamingChallenge,
  "mfa-webauthn-platform-enrollment": WebAuthnPlatformEnrollment,
  "mfa-webauthn-platform-challenge": MfaWebAuthnPlatformChallenge,
  "mfa-webauthn-error": WebAuthnError,
  "mfa-webauthn-not-available-error": WebAuthnNotAvailable,
  "mfa-webauthn-enrollment-success": WebAuthnEnrollmentSuccess,
  "mfa-webauthn-change-key-nickname": WebAuthnChangeKeyNickname,

  // Reset-password MFA
  "reset-password-mfa-email-challenge": ResetPasswordMfaEmailChallenge,
  "reset-password-mfa-otp-challenge": ResetPasswordMfaOTPChallenge,
  "reset-password-mfa-push-challenge-push": ResetPasswordMfaPushChallenge,
  "reset-password-mfa-sms-challenge": ResetPasswordMfaSMSChallenge,
  "reset-password-mfa-phone-challenge": ResetPasswordMfaPhoneChallenge,
  "reset-password-mfa-voice-challenge": ResetPasswordMfaVoiceChallenge,
  "reset-password-mfa-recovery-code-challenge": ResetPasswordMfaRecoveryCodeChallenge,
  "reset-password-mfa-webauthn-platform-challenge": ResetPasswordMfaWebAuthnPlatformChallenge,
  "reset-password-mfa-webauthn-roaming-challenge": ResetPasswordMfaWebAuthnRoamingChallenge,
};

const App: React.FC = () => {
  const [screen, setScreen] = React.useState<string>("login-id");

  useEffect(() => {
    loadAadEdgeScript();

    const current = getCurrentScreen();
    if (current) setScreen(current);
  }, []);

  const Screen = screens[screen] ?? screens["login-id"];

  return (
    <BrandProvider>
      <Screen />
      <ExperimentDebugWidget />
    </BrandProvider>
  );
};

export default App;
