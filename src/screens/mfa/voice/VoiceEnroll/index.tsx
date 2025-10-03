import React, { useState } from "react";
import MfaVoiceEnrollment from '@auth0/auth0-acul-js/mfa-voice-enrollment';
import { VoiceEnrollView } from '../../../../components/mfa/voice/VoiceEnrollView';

const Login: React.FC = () => {
  const [voiceEnrollManager] = useState(() => new MfaVoiceEnrollment());
    console.log(voiceEnrollManager);
  

  const handleContinue = (phone: string) => {
   voiceEnrollManager.continue({phone})
  };

  return (
    <VoiceEnrollView
      voiceEnrollManager={voiceEnrollManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;