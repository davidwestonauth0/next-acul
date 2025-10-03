import React, { useState } from "react";
import MfaVoiceChallenge from '@auth0/auth0-acul-js/reset-password-mfa-voice-challenge';
import { VoiceChallengeView } from '../../../../../components/reset-password/mfa/voice/VoiceChallengeView';

const Login: React.FC = () => {
  const [voiceChallengeManager] = useState(() => new MfaVoiceChallenge());
    console.log(voiceChallengeManager);
  

  const handleContinue = (code: string, rememberDevice: boolean) => {
   voiceChallengeManager.continue({code, rememberDevice})
  };

  return (
    <VoiceChallengeView
      voiceChallengeManager={voiceChallengeManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;