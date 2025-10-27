import React, { useState } from "react";
import MfaOtpEnrollmentCode from '@auth0/auth0-acul-js/mfa-otp-enrollment-code';
import { OTPEnrollCodeView } from '../../../../components/mfa/otp/OTPEnrollCodeView';

const Login: React.FC = () => {
  const [otpEnrollCodeManager] = useState(() => new MfaOtpEnrollmentCode());
  console.log(otpEnrollCodeManager);

  return (
    <OTPEnrollCodeView
      otpEnrollCodeManager={otpEnrollCodeManager}
    />
  );
};

export default Login;