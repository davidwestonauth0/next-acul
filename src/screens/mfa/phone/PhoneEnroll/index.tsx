import React, { useState } from "react";
import MfaPhoneEnrollment from '@auth0/auth0-acul-js/mfa-phone-enrollment';
import { PhoneEnrollView } from '../../../../components/mfa/phone/PhoneEnrollView';

const Login: React.FC = () => {
  const [phoneEnrollManager] = useState(() => new MfaPhoneEnrollment());
    console.log(phoneEnrollManager);
  

  const handleContinue = (phone: string, type: 'sms' | 'voice') => {
   phoneEnrollManager.continueEnrollment({phone, type})
  };

  return (
    <PhoneEnrollView
      phoneEnrollManager={phoneEnrollManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;