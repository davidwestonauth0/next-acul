import React, { useRef } from 'react';
import AuthChallenge from "../AuthChallenge";

type LoginAndPasswordFormProps = {
  loginManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginAndPasswordForm: React.FC<LoginAndPasswordFormProps> = ({
  loginManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const username = userNameRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    var captcha = "";
    if (loginManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    loginManager.login({username, password, captcha: loginManager.screen.isCaptchaAvailable ? captcha : ""})
  };

  return (
    <div className="mb-4">
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <p>{loginManager.screen.texts.description}</p>
        <div className="mt-4 space-y-2"></div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          {loginManager.screen.texts.emailPlaceholder}
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={loginManager.screen.texts.emailPlaceholder}
          required
          ref={userNameRef}
        />
      </div>

        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            {loginManager.screen.texts.passwordPlaceholder}
          </label>
          <input
            type="password"
            id="password"
            autoFocus
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={loginManager.screen.texts.passwordPlaceholder}
            required
            ref={passwordRef}
          />
        </div>

      {loginManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={loginManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        {loginManager.screen.texts.passwordPlaceholder}
      </button>
      </form>
    </div>
  );
};