import React, { useState } from "react";
import MfaPhoneEnrollment from '@auth0/auth0-acul-js/mfa-phone-enrollment';
import { PhoneEnrollView } from '../../../../components/mfa/phone/PhoneEnrollView';

const Login: React.FC = () => {
  const [phoneEnrollManager] = useState(() => new MfaPhoneEnrollment());
    console.log(phoneEnrollManager);

  return (
    <PhoneEnrollView
      phoneEnrollManager={phoneEnrollManager}
    />
  );
};

export default Login;