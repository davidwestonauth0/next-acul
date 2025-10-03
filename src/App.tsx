import React, { useEffect, Suspense } from "react";
import { getCurrentScreen } from "@auth0/auth0-acul-js";
import "./index.css";

const LoginPassword = React.lazy(() => import("./screens/LoginPassword"));
const LoginId = React.lazy(() => import("./screens/LoginId"));
const Login = React.lazy(() => import("./screens/Login"));
const SignupId = React.lazy(() => import("./screens/SignupId"));
const RedeemTicket = React.lazy(() => import("./screens/RedeemTicket"));
const PasswordlessEmail = React.lazy(() => import("./screens/PasswordlessEmail"));
const PasswordlessSms = React.lazy(() => import("./screens/PasswordlessSms"));
const VerifyEmail = React.lazy(() => import("./screens/VerifyEmail"));
const VerifyPhone = React.lazy(() => import("./screens/VerifyPhone"));
const ResetPassword = React.lazy(() => import("./screens/reset-password/ResetPassword"));
const ResetPasswordRequest = React.lazy(() => import("./screens/reset-password/ResetPasswordRequest"));
const ResetPasswordSuccess = React.lazy(() => import("./screens/reset-password/ResetPasswordSuccess"));
const ResetPasswordEmail = React.lazy(() => import("./screens/reset-password/ResetPasswordEmail"));
const ResetPasswordError = React.lazy(() => import("./screens/reset-password/ResetPasswordError"));
const SignupPassword = React.lazy(() => import("./screens/SignupPassword"));
const OrgPicker = React.lazy(() => import("./screens/organizations/OrgPicker"));
const OrgSelect = React.lazy(() => import("./screens/organizations/OrgSelect"));
const AcceptOrgInvite = React.lazy(() => import("./screens/organizations/AcceptOrgInvite"));
const BeginEnrollOptions = React.lazy(() => import("./screens/mfa/BeginEnrollOptions"));
const BrowserCapabilities = React.lazy(() => import("./screens/mfa/BrowserCapabilities"));
const ChallengeOptions = React.lazy(() => import("./screens/mfa/ChallengeOptions"));
const EnrollResult = React.lazy(() => import("./screens/mfa/EnrollResult"));
const EmailChallenge = React.lazy(() => import("./screens/mfa/email/EmailChallenge"));
const EmailList = React.lazy(() => import("./screens/mfa/email/EmailList"));
const OTPChallenge = React.lazy(() => import("./screens/mfa/otp/OTPChallenge"));
const OTPEnrollCode = React.lazy(() => import("./screens/mfa/otp/OTPEnrollCode"));
const OTPEnrollQR = React.lazy(() => import("./screens/mfa/otp/OTPEnrollQR"));
const SMSChallenge = React.lazy(() => import("./screens/mfa/sms/SMSChallenge"));
const SMSList = React.lazy(() => import("./screens/mfa/sms/SMSList"));
const SMSEnroll = React.lazy(() => import("./screens/mfa/sms/SMSEnroll"));
const VoiceChallenge = React.lazy(() => import("./screens/mfa/voice/VoiceChallenge"));
const VoiceEnroll = React.lazy(() => import("./screens/mfa/voice/VoiceEnroll"));
const PhoneChallenge = React.lazy(() => import("./screens/mfa/phone/PhoneChallenge"));
const PhoneEnroll = React.lazy(() => import("./screens/mfa/phone/PhoneEnroll"));
const RecoveryCodeChallenge = React.lazy(() => import("./screens/mfa/recovery-code/RecoveryCodeChallenge"));
const RecoveryCodeEnroll = React.lazy(() => import("./screens/mfa/recovery-code/RecoveryCodeEnrollment"));
const SMSCountryCodes = React.lazy(() => import("./screens/mfa/sms/SMSCountryCodes"));
const PushChallenge = React.lazy(() => import("./screens/mfa/push/PushChallenge"));
const PushEnrollQR = React.lazy(() => import("./screens/mfa/push/PushEnrollQR"));
const PushList = React.lazy(() => import("./screens/mfa/push/PushList"));
const PushWelcome = React.lazy(() => import("./screens/mfa/push/PushWelcome"));
const DeviceCodeActivation = React.lazy(() => import("./screens/device-code/DeviceCodeActivation"));
const DeviceCodeActivationAllowed = React.lazy(() => import("./screens/device-code/DeviceCodeActivationAllowed"));
const DeviceCodeActivationDenied = React.lazy(() => import("./screens/device-code/DeviceCodeActivationDenied"));
const DeviceCodeConfirmation = React.lazy(() => import("./screens/device-code/DeviceCodeConfirmation"));
const PasskeyEnrollment = React.lazy(() => import("./screens/passkey/PasskeyEnrollment"));
const PasskeyEnrollmentLocal = React.lazy(() => import("./screens/passkey/PasskeyEnrollmentLocal"));
const MfaWebAuthnRoamingEnrollment = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnRoamingEnrollment"));
const MfaWebAuthnRoamingChallenge = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnRoamingChallenge"));
const MfaWebAuthnPlatformEnrollment = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnPlatformEnrollment"));
const MfaWebAuthnPlatformChallenge = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnPlatformChallenge"));
const MfaWebAuthnError = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnError"));
const MfaWebAuthnEnrollmentSuccess = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnEnrollmentSuccess"));
const MfaWebAuthnChangeKeyNickname = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnChangeKeyNickname"));
const MfaPasswordResetEmailChallenge = React.lazy(() => import("./screens/reset-password/mfa/email/EmailChallenge"));
const MfaPasswordResetOtpChallenge = React.lazy(() => import("./screens/reset-password/mfa/otp/OTPChallenge"));
const MfaPasswordResetPushChallenge = React.lazy(() => import("./screens/reset-password/mfa/push/PushChallenge"));
const MfaPasswordResetSmsChallenge = React.lazy(() => import("./screens/reset-password/mfa/sms/SMSChallenge"));
const MfaPasswordResetPhoneChallenge = React.lazy(() => import("./screens/reset-password/mfa/phone/PhoneChallenge"));
const MfaPasswordResetVoiceChallenge = React.lazy(() => import("./screens/reset-password/mfa/voice/VoiceChallenge"));
const MfaPasswordResetRecoveryCodeChallenge = React.lazy(() => import("./screens/reset-password/mfa/recovery-code/RecoveryCodeChallenge"));
const MfaPasswordResetWebauthnPlatformChallenge = React.lazy(() => import("./screens/reset-password/mfa/webauthn/WebAuthnPlatformChallenge"));
const MfaPasswordResetWebauthnRoamingChallenge = React.lazy(() => import("./screens/reset-password/mfa/webauthn/WebAuthnRoamingChallenge"));

const App: React.FC = () => {
  const [screen, setScreen] = React.useState("login-id");
  useEffect(() => {
    const current = getCurrentScreen();
    setScreen(current!);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case "login-id":
        return <LoginId />;
      case "login":
        return <Login />;
      case "signup-id":
        return <SignupId />;
      case "email-identifier-challenge":
        return <VerifyEmail />;
      case "phone-identifier-challenge":
        return <VerifyPhone />;
      case "login-passwordless-email-code":
        return <PasswordlessEmail />;
      case "reset-password":
        return <ResetPassword />;
      case "reset-password-request":
        return <ResetPasswordRequest />;
      case "reset-password-email":
        return <ResetPasswordEmail />;
      case "reset-password-success":
        return <ResetPasswordSuccess />;
      case "reset-password-error":
        return <ResetPasswordError />;
      case "login-passwordless-sms-otp":
        return <PasswordlessSms />;
      case "signup-password":
        return <SignupPassword />;
      case "login-password":
        return <LoginPassword />;
      case "organization-selection":
        return <OrgSelect />;
      case "organization-picker":
        return <OrgPicker />;
      case "accept-invitation":
        return <AcceptOrgInvite />;
      case "mfa-detect-browser-capabilities":
        return <BrowserCapabilities />;
      case "mfa-login-options":
        return <ChallengeOptions />;
      case "mfa-enroll-result":
        return <EnrollResult />;
      case "mfa-begin-enroll-options":
        return <BeginEnrollOptions />;
      case "mfa-email-challenge":
        return <EmailChallenge />;
      case "mfa-email-list":
        return <EmailList />;
      case "mfa-otp-enrollment-qr":
        return <OTPEnrollQR />;
      case "mfa-otp-enrollment-code":
        return <OTPEnrollCode />;
      case "mfa-otp-challenge":
        return <OTPChallenge />;
      case "mfa-sms-enrollment":
        return <SMSEnroll />;
      case "mfa-voice-enrollment":
        return <VoiceEnroll />;
      case "mfa-phone-enrollment":
        return <PhoneEnroll />;
      case "mfa-recovery-code-enrollment":
        return <RecoveryCodeEnroll />;
      case "mfa-recovery-code-challenge":
        return <RecoveryCodeChallenge />;
      case "mfa-country-codes":
        return <SMSCountryCodes />;
      case "mfa-sms-challenge":
        return <SMSChallenge />;
      case "mfa-voice-challenge":
        return <VoiceChallenge />;
      case "mfa-phone-challenge":
        return <PhoneChallenge />;
      case "mfa-sms-list":
        return <SMSList />;
      case "mfa-push-welcome":
        return <PushWelcome />;
      case "mfa-push-enrollment-qr":
        return <PushEnrollQR />;
      case "mfa-push-challenge-push":
        return <PushChallenge />;
      case "mfa-push-list":
        return <PushList />;
      case "redeem-ticket":
        return <RedeemTicket />;
      case "device-code-activation-allowed":
        return <DeviceCodeActivationAllowed />;
      case "device-code-activation-denied":
        return <DeviceCodeActivationDenied />;
      case "device-code-activation":
        return <DeviceCodeActivation />;
      case "device-code-confirmation":
        return <DeviceCodeConfirmation />;
      case "passkey-enrollment":
        return <PasskeyEnrollment />;
      case "passkey-enrollment-local":
        return <PasskeyEnrollmentLocal />;
      case "mfa-webauthn-roaming-enrollment":
        return <MfaWebAuthnRoamingEnrollment />;
      case "mfa-webauthn-roaming-challenge":
        return <MfaWebAuthnRoamingChallenge />;
      case "mfa-webauthn-platform-enrollment":
        return <MfaWebAuthnPlatformEnrollment />;
      case "mfa-webauthn-platform-challenge":
        return <MfaWebAuthnPlatformChallenge />;
      case "mfa-webauthn-error":
        return <MfaWebAuthnError />;
      case "mfa-webauthn-enrollment-success":
        return <MfaWebAuthnEnrollmentSuccess />;
      case "mfa-webauthn-change-key-nickname":
        return <MfaWebAuthnChangeKeyNickname />;
      case "reset-password-mfa-email-challenge":
        return <MfaPasswordResetEmailChallenge />;
      case "reset-password-mfa-otp-challenge":
        return <MfaPasswordResetOtpChallenge />;
      case "reset-password-mfa-push-challenge-push":
        return <MfaPasswordResetPushChallenge />;
      case "reset-password-mfa-sms-challenge":
        return <MfaPasswordResetSmsChallenge />;
      case "reset-password-mfa-phone-challenge":
        return <MfaPasswordResetPhoneChallenge />;
      case "reset-password-mfa-voice-challenge":
        return <MfaPasswordResetVoiceChallenge />;
      case "reset-password-mfa-recovery-code-challenge":
        return <MfaPasswordResetRecoveryCodeChallenge />;
      case "reset-password-mfa-webauthn-platform-challenge":
        return <MfaPasswordResetWebauthnPlatformChallenge />;
      case "reset-password-mfa-webauthn-roaming-challenge":
        return <MfaPasswordResetWebauthnRoamingChallenge />;
      default:
        return <LoginId />;
    }
  };

//   phone-identifier-challenge
//   phone-identifier-enrollment


// Logout
// Logout Aborted
// Logout Complete
// MFA Recovery Code Challenge New Code
// Email Verification Result
// Login Email Verification

  return <Suspense fallback={<div>Loading...</div>}>{renderScreen()}</Suspense>;
};

export default App;
