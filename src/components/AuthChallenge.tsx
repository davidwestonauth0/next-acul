import Turnstile from "react-turnstile";
import { useState } from 'react';

interface IAuthChallenge {
  siteKey: string
}

export default function AuthChallenge({ siteKey }: IAuthChallenge) {

  const [token, setToken ] = useState("")

  const captchaWidget = {
     transform: 'scale(1.06)',
     transformOrigin: '0 0'
   };

  return (
    <>
      <div style={captchaWidget}>
        <Turnstile
          sitekey={siteKey}
          onVerify={setToken}
        />
        <input
          type="hidden"
          name="captcha"
          id="captcha"
          value={token}
        />
      </div>
    </>
  );
}