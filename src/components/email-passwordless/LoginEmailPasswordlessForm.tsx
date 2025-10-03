import React, { useRef } from 'react';
import AuthChallenge from "../AuthChallenge";

type LoginEmailPasswordlessFormProps = {
  loginPasswordlessEmailManager: any;
};

export const LoginEmailPasswordlessForm: React.FC<LoginEmailPasswordlessFormProps> = ({
    loginPasswordlessEmailManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = emailRef.current?.value ?? "";
    const code = codeRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    var captcha = "";
    if (loginPasswordlessEmailManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    loginPasswordlessEmailManager.submitCode({email, code, 'ulp-remember-me': rememberDevice, captcha: loginPasswordlessEmailManager.screen.isCaptchaAvailable ? captcha : ""})
  };

  return (
    <div className="mb-4">
      <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your email"
          value={loginPasswordlessEmailManager.screen.data.username}
          disabled
          required
          ref={emailRef}
        />
        <a
            href={loginPasswordlessEmailManager.screen.editIdentifierLink}
            className="text-nextBlack hover:underline"
        >
            {loginPasswordlessEmailManager.screen.texts.editText}
        </a>
      </div>

      <div className="mb-4">
        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
          {loginPasswordlessEmailManager.screen.texts.placeholder}
        </label>
        <input
          type="text"
          id="code"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={loginPasswordlessEmailManager.screen.texts.placeholder}
          required
          autoFocus
          ref={codeRef}
        />
        <a
            onClick={loginPasswordlessEmailManager.resendCode}
            href="#"
            className="text-nextBlack hover:underline"
        >
            {loginPasswordlessEmailManager.screen.texts.resendText} {loginPasswordlessEmailManager.screen.texts.resendActionText}
        </a>
      </div>
      {loginPasswordlessEmailManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={loginPasswordlessEmailManager.screen.captcha.siteKey}
          />
        </div>
      )}

        <div className="mb-4">
          <label
            htmlFor="rememberDevice"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
          <input
            id="rememberDevice"
            name="rememberDevice"
            type="checkbox"
            ref={rememberDeviceRef}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          Stay logged in on this device?
          </label>
        </div>

      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        {loginPasswordlessEmailManager.screen.texts.buttonText}
      </button>
      </form>
    </div>
  );
};