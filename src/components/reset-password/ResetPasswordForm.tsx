import React, { useRef, useEffect, useState } from 'react';
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import PasswordChecklist from "react-password-checklist"

type ResetPasswordFormProps = {
  resetPasswordManager: any;
};

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  resetPasswordManager
}) => {
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
    const [password, setPassword] = useState("")
    const [passwordAgain, setPasswordAgain] = useState("")
    const [isValidPassword, setIsValidPassword] = useState(false)

      useEffect(() => {
            setIsLoading(false);
      }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true)
    const resetPassword = passwordRef.current?.value ?? "";
    const reenterPassword = confirmPasswordRef.current?.value ?? "";
    var captcha = "";
    if (resetPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    if (isValidPassword && (resetPassword == reenterPassword)) {
        resetPasswordManager.resetPassword({'password-reset': resetPassword, 're-enter-password': reenterPassword, captcha: resetPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
    }
  };

  return (
      <>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
        <Loader />
        </div>

      )}
    <div className="mb-4">
    <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            New Password
          </label>
          <input
            type="password"
            id="password"
            onChange={e => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            placeholder="Enter your password"
            required
            ref={passwordRef}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
            Confirm password
          </label>
          <input
            type="password"
            id="confirmPassword"
            onChange={e => setPasswordAgain(e.target.value)}
            className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            placeholder="Confirm your password"
            required
            ref={confirmPasswordRef}
          />
        </div>

        <PasswordChecklist
                rules={["minLength","specialChar","number","capital","match"]}
                minLength={resetPasswordManager.transaction.passwordPolicy.minLength}
                value={password}
                onChange={(isValid) => {setIsValidPassword(isValid)}}
                valueAgain={passwordAgain}
        />
      
      {resetPasswordManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={resetPasswordManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
      >
        Set New Password
      </button>
      </form>
    </div>
    </>
  );
};