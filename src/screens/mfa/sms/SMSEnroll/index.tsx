import React, { useState } from "react";
import MfaSmsEnrollment from '@auth0/auth0-acul-js/mfa-sms-enrollment';
import { SMSEnrollView } from '../../../../components/mfa/sms/SMSEnrollView';

const Login: React.FC = () => {
  const [smsEnrollManager] = useState(() => new MfaSmsEnrollment());
    console.log(smsEnrollManager);
  

  const handleContinue = (phone: string, captcha: string) => {
    smsEnrollManager.continueEnrollment({
      phone,
      ...(smsEnrollManager.screen.isCaptchaAvailable ? { captcha } : {}),
    });
  };

  return (
    <SMSEnrollView
      smsEnrollManager={smsEnrollManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;