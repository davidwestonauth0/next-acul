import React, { useState } from "react";
import MfaVoiceChallenge from '@auth0/auth0-acul-js/mfa-voice-challenge';
import { VoiceChallengeView } from '../../../../components/mfa/voice/VoiceChallengeView';

const Login: React.FC = () => {
  const [voiceChallengeManager] = useState(() => new MfaVoiceChallenge());
  console.log(voiceChallengeManager);

  return (
    <VoiceChallengeView
      voiceChallengeManager={voiceChallengeManager}
    />
  );
};

export default Login;