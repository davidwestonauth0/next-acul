import React, { useState } from "react";
import MfaOtpEnrollmentQr from '@auth0/auth0-acul-js/mfa-otp-enrollment-qr';
import { OTPEnrollQRView } from '../../../../components/mfa/otp/OTPEnrollQRView';

const Login: React.FC = () => {
  const [otpEnrollQRManager] = useState(() => new MfaOtpEnrollmentQr());
    console.log(otpEnrollQRManager);


  const handleContinue = (code: string) => {
   otpEnrollQRManager.continue({code})
  };

  return (
    <OTPEnrollQRView
      otpEnrollQRManager={otpEnrollQRManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;