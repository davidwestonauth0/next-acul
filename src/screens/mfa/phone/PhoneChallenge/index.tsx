import React, { useState } from "react";
import MfaPhoneChallenge from '@auth0/auth0-acul-js/mfa-phone-challenge';
import { PhoneChallengeView } from '../../../../components/mfa/phone/PhoneChallengeView';

const Login: React.FC = () => {
  const [phoneChallengeManager] = useState(() => new MfaPhoneChallenge());
    console.log(phoneChallengeManager);



  return (
    <PhoneChallengeView
      phoneChallengeManager={phoneChallengeManager}
    />
  );
};

export default Login;