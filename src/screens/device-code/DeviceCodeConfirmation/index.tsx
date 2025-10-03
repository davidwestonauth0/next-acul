import React, { useState } from "react";
import DeviceCodeConfirmation from "@auth0/auth0-acul-js/device-code-confirmation";
import { DeviceCodeConfirmationView } from '../../../components/device-code/DeviceCodeConfirmationView';

const Login: React.FC = () => {
  const [deviceCodeConfirmationManager] = useState(() => new DeviceCodeConfirmation());
  console.log(deviceCodeConfirmationManager);

  return (
    <DeviceCodeConfirmationView
        deviceCodeConfirmationManager={deviceCodeConfirmationManager}
    />
  );
};

export default Login;