import React, { useRef, useEffect, useState } from 'react';
import AuthChallenge from "../AuthChallenge";
import { AuthLinks } from "../AuthLinks";
import Loader from "../Loader";

type LoginPasswordFormProps = {
  loginPasswordManager: any;
};

export const LoginPasswordForm: React.FC<LoginPasswordFormProps> = ({
  loginPasswordManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
      if (loginPasswordManager.untrustedData.submittedFormData['ulp-password'] && loginPasswordManager.transaction.hasErrors === false) {
          const username = userNameRef.current?.value ?? "";
          const password = loginPasswordManager.untrustedData.submittedFormData['ulp-password'];

          const rememberDevice = loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']
          var captcha = "";
          if (loginPasswordManager.screen.isCaptchaAvailable) {
              captcha = (document.getElementById('captcha') as HTMLInputElement).value
          }
          loginPasswordManager.login({username, password, 'ulp-remember-me': rememberDevice, captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
      } else {
        setIsLoading(false);
      }
  }, []);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const username = userNameRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    var captcha = "";
    if (loginPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    loginPasswordManager.login({username, password, 'ulp-remember-me': rememberDevice, captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
    //setIsLoading(false);
  };


    const emailChange = async () => {
        setIsLoading(true);
        console.log("in email change")
        window.location.href=loginPasswordManager.screen.editIdentifierLink
        //setIsLoading(false);
    };



  return (
    <>
    {isLoading && (
      <div className="flex-grow flex items-center justify-center">
      <Loader />
      </div>

    )}
        <div className="mb-4">
        {!loginPasswordManager.untrustedData.submittedFormData['ulp-password'] || loginPasswordManager.transaction.hasErrors === true && (

        <div className="mb-4">
        <div className="mt-4 space-y-2"></div>
      <form method='post' id='trigger-email-passwordless' data-form-secondary='true'>
        <input type='hidden' name='state' value={loginPasswordManager.transaction.state}></input>
        <input type='hidden' name='connection' value='email'></input>
        <a className="text-nextBlack hover:underline">
        <button type='submit' id='switchConnectionButton' data-action-button-secondary='true'>
            {loginPasswordManager.screen.texts['var-emailPasswordless']}
        </button>
        </a>
     </form>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              {loginPasswordManager.screen.texts.usernamePlaceholder}
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              required
              defaultValue={loginPasswordManager.screen.data.username}
              disabled={isLoading}
            onClick={emailChange}
            onFocus={emailChange}
              ref={userNameRef}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-black-700 mb-2">
              {loginPasswordManager.screen.texts.passwordPlaceholder}
            </label>
            <input
              type="password"
              id="password"
              disabled={isLoading}
              autoFocus
              ref={passwordRef}
              defaultValue={loginPasswordManager.untrustedData.submittedFormData['ulp-password']}
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            />
          </div>

          {loginPasswordManager.screen.links && (
            <AuthLinks
              resetPasswordLink={loginPasswordManager.screen.resetPasswordLink}
            />
          )}
      <div className="mt-4 space-y-2"></div>
          {loginPasswordManager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge
                siteKey={loginPasswordManager.screen.captcha.siteKey}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
          >
            {loginPasswordManager.screen.texts.buttonText}
          </button>
            <div className="mt-4 space-y-2"></div>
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
              checked={loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']}
              disabled={isLoading}
              className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            />
            Stay logged in on this device?
            </label>
          </div>

        </form>

        </div>


            )}
        </div>
    </>
  );
};