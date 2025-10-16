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
      const [isPasswordVisible, setIsPasswordVisible] = useState(false);
      const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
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
            <div className="relative">
              <input
                type={isPasswordVisible ? "text" : "password"}
                id="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 pr-16"
                placeholder="Enter your password"
                required
                ref={passwordRef}
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-xs font-bold text-gray-600 border-l border-gray-300 bg-gray-50 rounded-r-md hover:bg-gray-100"
              >
                {isPasswordVisible ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
              Confirm password
            </label>
            <div className="relative">
              <input
                type={isConfirmPasswordVisible ? "text" : "password"}
                id="confirmPassword"
                value={passwordAgain}
                onChange={e => setPasswordAgain(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 pr-16"
                placeholder="Confirm your password"
                required
                ref={confirmPasswordRef}
              />
              <button
                type="button"
                onClick={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-xs font-bold text-gray-600 border-l border-gray-300 bg-gray-50 rounded-r-md hover:bg-gray-100"
              >
                {isConfirmPasswordVisible ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </div>

        <PasswordChecklist
                rules={["minLength","specialChar","number","capital","match"]}
                minLength={10}
                value={password}
                onChange={(isValid) => {setIsValidPassword(isValid)}}
                valueAgain={passwordAgain}
        />

        <div className="mt-4 space-y-2"></div>
      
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