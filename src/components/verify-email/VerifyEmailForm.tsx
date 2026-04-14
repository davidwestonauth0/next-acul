import React, { useRef } from "react";
import AuthChallenge from "../AuthChallenge";

type VerifyEmailFormProps = {
  verifyEmailManager: any;
};

export const VerifyEmailForm: React.FC<VerifyEmailFormProps> = ({
  verifyEmailManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleContinue = () => {
    const code = codeRef.current?.value ?? "";
    console.log("here");
    console.log(code);
    var captcha = "";
    if (verifyEmailManager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    verifyEmailManager.submitEmailChallenge({
      captcha: verifyEmailManager.screen.isCaptchaAvailable ? captcha : "",
      code: code,
    });
  };

  const handleResend = () => {
    verifyEmailManager.resendCode({"ulp-custom":"test"});
  };

  const handleBack = () => {
    verifyEmailManager.returnToPrevious();
  };

  return (
    <div className="mb-4">
      <div className="mb-4">
        <label
          htmlFor="code"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {verifyEmailManager.screen.texts.placeholder}
        </label>
        <input
          type="text"
          id="code"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={verifyEmailManager.screen.texts.placeholder}
          required
          ref={codeRef}
        />
      </div>

      {verifyEmailManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge siteKey={verifyEmailManager.screen.captcha.siteKey} />
        </div>
      )}
      <div className="mb-4">
        <p>
          <a onClick={handleBack} className="text-nextBlack hover:underline">
            {verifyEmailManager.screen.texts.backButtonText}
          </a>
        </p>
      </div>
      <div className="mt-4 space-y-2"></div>
      <div className="mb-4">
        <p>
          <a onClick={handleResend} className="text-nextBlack hover:underline">
            {verifyEmailManager.screen.texts.resendActionText}
          </a>
        </p>
      </div>
      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        onClick={handleContinue}
      >
        {verifyEmailManager.screen.texts.buttonText}
      </button>
    </div>
  );
};
