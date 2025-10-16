import React, { useRef, useEffect, useState } from 'react';
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";

type ResetPasswordRequestFormProps = {
  resetPasswordRequestManager: any;
};

export const ResetPasswordRequestForm: React.FC<ResetPasswordRequestFormProps> = ({
  resetPasswordRequestManager
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
          setIsLoading(false);
    }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const username = userNameRef.current?.value ?? "";
    var captcha = "";
    if (resetPasswordRequestManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    console.log(username);
    resetPasswordRequestManager.resetPassword({username, captcha: resetPasswordRequestManager.screen.isCaptchaAvailable ? captcha : ""})
  };

    const handleSendOtp = async () => {
      setIsLoading(true);
      const username = userNameRef.current?.value ?? "";
      if (username !== "") {
      localStorage.setItem("sendOtp", username);
        resetPasswordRequestManager?.backToLogin()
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
        <p>Enter your mobile number or email address and we'll help you get access to your account.</p>
    </div>
      <div className="mb-4">

        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
         {resetPasswordRequestManager.screen.texts.phoneOrEmailPlaceholder}
        </label>
        <input
          type="text"
          id="username"
          autoFocus
        defaultValue={
          resetPasswordRequestManager.screen.data?.email ??
          resetPasswordRequestManager.screen.data?.username ??
          resetPasswordRequestManager.untrustedData.submittedFormData?.email ??
          resetPasswordRequestManager.untrustedData.submittedFormData?.username
        }
          className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
          required
          ref={userNameRef}
        />

      </div>
      
          {resetPasswordRequestManager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge
                siteKey={resetPasswordRequestManager.screen.captcha.siteKey}
              />
            </div>
          )}

    <div className="mb-4">
        <h2 className="text-1xl uppercase text-left font-bold mb-2">Password Reset</h2>
        <p>We'll send you a link to reset your password via <b>text message</b> and <b>email.</b></p>
    </div>
      <button
        className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
      >
        {resetPasswordRequestManager.screen.texts.buttonText}
      </button>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">
             OR
            </span>
          </div>
        </div>
        </div>
       <div className="mt-4 space-y-2"></div>


      <div className="mb-4">
          <h2 className="text-1xl uppercase text-left font-bold mb-2">One Time Passcode</h2>
          <p>We'll send you a one time passcode via <b>text message</b> and <b>email.</b> that will allow you to sign in.</p>
      </div>
        <button
          onClick={() => handleSendOtp()}
          type="button"
          className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
        >
          Send One Time Passcode
        </button>
        </form>

    </div>
    </>
  );
};