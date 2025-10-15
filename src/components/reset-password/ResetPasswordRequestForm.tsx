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
    //onContinue(username, captcha);
    setIsLoading(false)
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
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
         {resetPasswordRequestManager.screen.texts.emailPlaceholder}
        </label>
        <input
          type="text"
          id="username"
          autoFocus
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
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


      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md transition duration-300"
      >
        {resetPasswordRequestManager.screen.texts.buttonText}
      </button>
      </form>
    </div>
    </>
  );
};