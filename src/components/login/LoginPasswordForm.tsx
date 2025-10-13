import React, { useRef, useEffect } from 'react';
import AuthChallenge from "../AuthChallenge";

type LoginPasswordFormProps = {
  loginPasswordManager: any;
};

export const LoginPasswordForm: React.FC<LoginPasswordFormProps> = ({
  loginPasswordManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']);

  console.log(loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']);
  console.log(loginPasswordManager.untrustedData.submittedFormData['ulp-password']);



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
      }
  }, []);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const username = userNameRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    var captcha = "";
    if (loginPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    loginPasswordManager.login({username, password, 'ulp-remember-me': rememberDevice, captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
  };


    const emailChange = async () => {
        console.log("in email change")
        window.location.href=loginPasswordManager.screen.editIdentifierLink
    };



  return (
        <div className="mb-4">
        {!loginPasswordManager.untrustedData.submittedFormData['ulp-password'] || loginPasswordManager.transaction.hasErrors === true && (
            <div className="mb-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <p>{loginPasswordManager.screen.texts.description}</p>
                <div className="mt-4 space-y-2"></div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {loginPasswordManager.screen.texts.emailPlaceholder}
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                  value={loginPasswordManager.screen.data.username}
                  onClick={emailChange}
                  onFocus={emailChange}
                  ref={userNameRef}
                />
              </div>

                <div className="mb-4">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    {loginPasswordManager.screen.texts.passwordPlaceholder}
                  </label>
                  <input
                    type="password"
                    id="password"
                    autoFocus
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={loginPasswordManager.screen.texts.passwordPlaceholder}
                    required
                    ref={passwordRef}
                    defaultValue={loginPasswordManager.untrustedData.submittedFormData['ulp-password']}
                  />
                </div>

              {loginPasswordManager.screen.isCaptchaAvailable && (
                <div className="mb-4">
                  <AuthChallenge
                    siteKey={loginPasswordManager.screen.captcha.siteKey}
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
                  checked={loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                {loginPasswordManager.screen.texts['var-rememberDevice']}
                </label>
              </div>


              <button
                type="submit"
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                {loginPasswordManager.screen.texts.buttonText}
              </button>
              </form>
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
             </div>
            )}
        </div>

  );
};