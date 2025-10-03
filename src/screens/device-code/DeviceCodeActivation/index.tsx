import React, { useState } from "react";
import DeviceCodeActivation from "@auth0/auth0-acul-js/device-code-activation";
import { DeviceCodeActivationView } from '../../../components/device-code/DeviceCodeActivationView';

const Login: React.FC = () => {
  const [deviceCodeActivationManager] = useState(() => new DeviceCodeActivation());
  console.log(deviceCodeActivationManager);

  return (
    <DeviceCodeActivationView
        deviceCodeActivationManager={deviceCodeActivationManager}
    />
  );
};

export default Login;