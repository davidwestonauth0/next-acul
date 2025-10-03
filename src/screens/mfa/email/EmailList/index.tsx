import React, { useState } from "react";
import MfaEmailList from '@auth0/auth0-acul-js/mfa-email-list';
import { EmailListView } from '../../../../components/mfa/email/EmailListView';

const Login: React.FC = () => {
  const [emailListManager] = useState(() => new MfaEmailList());
    console.log(emailListManager);
  

  const handleContinue = (index: number) => {
   emailListManager.selectMfaEmail({index})
  };

  return (
    <EmailListView
      emailListManager={emailListManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;