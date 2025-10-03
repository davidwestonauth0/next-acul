import React, { useState } from "react";
import MfaSmsList from '@auth0/auth0-acul-js/mfa-sms-list';
import { SMSListView } from '../../../../components/mfa/sms/SMSListView';

const Login: React.FC = () => {
  const [smsListManager] = useState(() => new MfaSmsList());
    console.log(smsListManager);


  const handleContinue = (index: number) => {
      console.log(index);
   smsListManager.selectPhoneNumber({index})
  };

  return (
    <SMSListView
      smsListManager={smsListManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;