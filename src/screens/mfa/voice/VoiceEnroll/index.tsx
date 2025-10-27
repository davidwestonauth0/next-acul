import React, { useState } from "react";
import MfaVoiceEnrollment from '@auth0/auth0-acul-js/mfa-voice-enrollment';
import { VoiceEnrollView } from '../../../../components/mfa/voice/VoiceEnrollView';

const Login: React.FC = () => {
  const [voiceEnrollManager] = useState(() => new MfaVoiceEnrollment());
  console.log(voiceEnrollManager);

  return (
    <VoiceEnrollView
      voiceEnrollManager={voiceEnrollManager}
    />
  );
};

export default Login;