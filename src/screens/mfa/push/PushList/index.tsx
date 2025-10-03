import React, { useState } from "react";
import MfaPushList from '@auth0/auth0-acul-js/mfa-push-list';
import { PushListView } from '../../../../components/mfa/push/PushListView';

const Login: React.FC = () => {
  const [pushListManager] = useState(() => new MfaPushList());
    console.log(pushListManager);


  const handleContinue = (deviceIndex: number) => {
   pushListManager.selectMfaPushDevice({deviceIndex})
  };

  return (
    <PushListView
      pushListManager={pushListManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;