import React, { useState } from "react";
import MfaDetectBrowserCapabilities from "@auth0/auth0-acul-js/mfa-detect-browser-capabilities";
import { BrowserCapabilitiesView } from '../../../components/mfa/BrowserCapabilitiesView';

const Login: React.FC = () => {
  const [browserCapsManager] = useState(() => new MfaDetectBrowserCapabilities());
    console.log(browserCapsManager);
  

  const handleContinue = () => {
   browserCapsManager.detectCapabilities();
  };

  return (
    <BrowserCapabilitiesView
      browserCapsManager={browserCapsManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;