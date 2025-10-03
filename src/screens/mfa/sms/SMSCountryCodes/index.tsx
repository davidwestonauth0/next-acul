import React, { useState } from "react";
import MfaCountryCodes from '@auth0/auth0-acul-js/mfa-country-codes';
import SMSCountryCodesView from '../../../../components/mfa/sms/SMSCountryCodesView';
const Login: React.FC = () => {
  const [smsCountryCodesManager] = useState(() => new MfaCountryCodes());
    console.log(smsCountryCodesManager);
  

//   const handleContinue = (country_code: string, phone_prefix: string) => {
//    smsCountryCodesManager.selectCountryCode({country_code, phone_prefix})
//   };

  return (
    <SMSCountryCodesView
    />
  );
};

export default Login;