import React, { useRef, useEffect, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import { AuthLinks } from "../AuthLinks";
import Loader from "../Loader";

type LoginPasswordFormProps = {
  loginPasswordManager: any;
};

export const LoginPasswordForm: React.FC<LoginPasswordFormProps> = ({
  loginPasswordManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(
    loginPasswordManager.screen.data.username
  );
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (localStorage.getItem("sendOtp")) {
      localStorage.removeItem("sendOtp");
      var form = document.getElementById(
        "trigger-email-passwordless"
      ) as HTMLFormElement;
      form.submit();
    }
    //setIsLoading(false);
    else if (
      loginPasswordManager.untrustedData.submittedFormData["ulp-password"] &&
      loginPasswordManager.transaction.hasErrors === false
    ) {
      const username = userNameRef.current?.value ?? "";
      const password =
        loginPasswordManager.untrustedData.submittedFormData["ulp-password"];

      const rememberDevice =
        loginPasswordManager.untrustedData.submittedFormData["ulp-remember-me"];
      var captcha = "";
      if (loginPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById("captcha") as HTMLInputElement)
          .value;
      }
      loginPasswordManager.login({
        username,
        password,
        "ulp-remember-me": rememberDevice,
        captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : "",
      });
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
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    loginPasswordManager.login({
      username,
      password,
      "ulp-remember-me": rememberDevice,
      captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : "",
    });
    //setIsLoading(false);
  };

  const emailChange = async () => {
    setIsLoading(true);
    console.log("in email change");
    window.location.href = loginPasswordManager.screen.editIdentifierLink;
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
        <div className="mb-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {loginPasswordManager.screen.texts.usernamePlaceholder}
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-3 py-2 bg-gray-100 border border-black-300 rounded-md focus:outline-none"
                required
                value={loginPasswordManager.screen.data.username}
                disabled={isLoading}
                onClick={emailChange}
                onFocus={emailChange}
                ref={userNameRef}
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {loginPasswordManager.screen.texts.passwordPlaceholder}
              </label>
              <input
                type="password"
                id="password"
                disabled={isLoading}
                autoFocus
                ref={passwordRef}
                className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              />
            </div>

            {loginPasswordManager.screen.links && (
              <AuthLinks
                resetPasswordLink={
                  loginPasswordManager.screen.resetPasswordLink
                }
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
                  disabled={isLoading}
                  className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
                />
                &nbsp;Stay logged in on this device?
              </label>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-2"></div>

          <div className="mb-4">
            <h2 className="text-1xl uppercase text-left font-bold mb-2">
              One Time Passcode
            </h2>
            <p>
              We'll send you a one time passcode via <b>text message</b> and{" "}
              <b>email.</b> that will allow you to sign in.
            </p>
          </div>
          <form
            method="post"
            id="trigger-email-passwordless"
            data-form-secondary="true"
          >
            <input
              type="hidden"
              name="state"
              value={loginPasswordManager.transaction.state}
            ></input>
            <input type="hidden" name="connection" value="email"></input>
            <button
              type="submit"
              className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
            >
              Send One Time Passcode
            </button>
          </form>
          <div className="mt-4 space-y-2"></div>
        </div>
      </div>
    </>
  );
};
