import React, { useState } from "react";
import DeviceCodeActivationDenied from "@auth0/auth0-acul-js/device-code-activation-denied";
import { DeviceCodeActivationDeniedView } from '../../../components/device-code/DeviceCodeActivationDeniedView';

const Login: React.FC = () => {
  const [deviceCodeActivationDeniedManager] = useState(() => new DeviceCodeActivationDenied());
  console.log(deviceCodeActivationDeniedManager);

  return (
    <DeviceCodeActivationDeniedView
        deviceCodeActivationDeniedManager={deviceCodeActivationDeniedManager}
    />
  );
};

export default Login;