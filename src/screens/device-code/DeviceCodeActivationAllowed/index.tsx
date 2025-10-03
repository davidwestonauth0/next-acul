import React, { useState } from "react";
import DeviceCodeActivationAllowed from "@auth0/auth0-acul-js/device-code-activation-allowed";
import { DeviceCodeActivationAllowedView } from '../../../components/device-code/DeviceCodeActivationAllowedView';

const Login: React.FC = () => {
  const [deviceCodeActivationAllowedManager] = useState(() => new DeviceCodeActivationAllowed());
  console.log(deviceCodeActivationAllowedManager);

  return (
    <DeviceCodeActivationAllowedView
        deviceCodeActivationAllowedManager={deviceCodeActivationAllowedManager}
    />
  );
};

export default Login;