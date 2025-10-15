import React, { useRef, useState, useEffect } from 'react';
import AuthChallenge from "../AuthChallenge";
import OtpInput from 'react-otp-input';
import Loader from "../Loader";

type LoginEmailPasswordlessFormProps = {
  loginPasswordlessEmailManager: any;
};

export const LoginEmailPasswordlessForm: React.FC<LoginEmailPasswordlessFormProps> = ({
    loginPasswordlessEmailManager,
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    const emailChange = async () => {
        setIsLoading(true);
        console.log("in email change")
        window.location.href=loginPasswordlessEmailManager.screen.editIdentifierLink
        //setIsLoading(false);
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true)
    const email = emailRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    var captcha = "";
    if (loginPasswordlessEmailManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    loginPasswordlessEmailManager.submitCode({email, code: otp, 'ulp-remember-me': rememberDevice, captcha: loginPasswordlessEmailManager.screen.isCaptchaAvailable ? captcha : ""})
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
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={loginPasswordlessEmailManager.screen.data.username}
          disabled
          onClick={emailChange}
          onFocus={emailChange}
          required
          ref={emailRef}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
          {loginPasswordlessEmailManager.screen.texts.placeholder}
        </label>
         <OtpInput
           value={otp}
           inputStyle="inputStyle"
           inputType="number"
           onChange={setOtp}
           numInputs={6}
           renderSeparator={<span></span>}
           renderInput={(props) => <input {...props} />}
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
            disabled={isLoading}
            ref={rememberDeviceRef}
            className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
          />
          Stay logged in on this device?
          </label>
        </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
      >
        {loginPasswordlessEmailManager.screen.texts.buttonText}
      </button>
      </form>
    </div>
    </>
  );
};