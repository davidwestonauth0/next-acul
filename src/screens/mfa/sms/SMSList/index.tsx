import React, { useState } from "react";
import MfaSmsList from '@auth0/auth0-acul-js/mfa-sms-list';
import { SMSListView } from '../../../../components/mfa/sms/SMSListView';

const Login: React.FC = () => {
  const [smsListManager] = useState(() => new MfaSmsList());
  console.log(smsListManager);

  return (
    <SMSListView
      smsListManager={smsListManager}
    />
  );
};

export default Login;