import React, { useRef } from 'react';
import AuthChallenge from "../AuthChallenge";

type ResetPasswordFormProps = {
  resetPasswordManager: any;
};

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  resetPasswordManager
}) => {
  const resetPasswordRef = useRef<HTMLInputElement>(null);
  const reenterPasswordRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resetPassword = resetPasswordRef.current?.value ?? "";
    const reenterPassword = reenterPasswordRef.current?.value ?? "";
    var captcha = "";
    if (resetPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    resetPasswordManager.resetPassword({'password-reset': resetPassword, 're-enter-password': reenterPassword, captcha: resetPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
  };

  return (
    <div className="mb-4">
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="resetPassword" className="block text-sm font-medium text-gray-700 mb-2">
          {resetPasswordManager.screen.texts.passwordPlaceholder}
        </label>
        <input
          type="password"
          id="resetPassword"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={resetPasswordManager.screen.texts.passwordPlaceholder}
          required
          ref={resetPasswordRef}
        />

      </div>

        <div className="mb-4">
          <label htmlFor="reenterPassword" className="block text-sm font-medium text-gray-700 mb-2">
            {resetPasswordManager.screen.texts.reEnterpasswordPlaceholder}
          </label>
          <input
            type="password"
            id="reenterPassword"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={resetPasswordManager.screen.texts.reEnterpasswordPlaceholder}
            required
            ref={reenterPasswordRef}
          />

        </div>
      
      {resetPasswordManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={resetPasswordManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        {resetPasswordManager.screen.texts.buttonText}
      </button>
      </form>
    </div>
  );
};