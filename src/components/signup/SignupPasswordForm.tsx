import React, { useRef, useState, useEffect } from 'react';
import Select, { SelectInstance } from "react-select";
import AuthChallenge from "../AuthChallenge";
import PasswordChecklist from "react-password-checklist"
import Loader from "../Loader";

type SignupPasswordFormProps = {
  signupPasswordManager: any;
};

export const SignupPasswordForm: React.FC<SignupPasswordFormProps> = ({
  signupPasswordManager,
}) => {
  const emailRef = useRef<HTMLInputElement>(
    signupPasswordManager.screen.data.email
  );
  const passwordRef = useRef<HTMLInputElement>(
    signupPasswordManager.untrustedData.submittedFormData['ulp-password']
  );
  const confirmPasswordRef = useRef<HTMLInputElement>(
    signupPasswordManager.untrustedData.submittedFormData['ulp-password']
  );
  const firstNameRef = useRef<HTMLInputElement>(
    signupPasswordManager.untrustedData.submittedFormData['ulp-first-name']
  );
  const lastNameRef = useRef<HTMLInputElement>(
     signupPasswordManager.untrustedData.submittedFormData['ulp-last-name']
  );
  interface Option {
    value: string;
    label: string;
  }
  const prefLanguageRef = useRef<SelectInstance<Option> | null>(
    signupPasswordManager.untrustedData.submittedFormData['ulp-preferred-language']
  );

    useEffect(() => {
        setIsLoading(false);
        if (signupPasswordManager.untrustedData.submittedFormData['ulp-password'] && signupPasswordManager.transaction.hasErrors === false) {
            console.log("here")
            const email = emailRef.current?.value ?? signupPasswordManager.screen.data.email;
            console.log(email)
            const password = signupPasswordManager.untrustedData.submittedFormData['ulp-password'];
            const firstName = signupPasswordManager.untrustedData.submittedFormData['ulp-first-name'];
            const lastName = signupPasswordManager.untrustedData.submittedFormData['ulp-last-name'];
            const prefLanguage = signupPasswordManager.untrustedData.submittedFormData['ulp-preferred-language'];

            //const rememberDevice = loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']
            var captcha = "";
            if (signupPasswordManager.screen.isCaptchaAvailable) {
                captcha = (document.getElementById('captcha') as HTMLInputElement).value
            }
            signupPasswordManager.signup({email, 'ulp-first-name': firstName, 'ulp-last-name': lastName, 'ulp-preferred-language': prefLanguage, 'ulp-with-password': true, password, captcha: signupPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
        } else {
          setIsLoading(false);
        }
    }, []);

  const options: Option[] = [
      { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'dutch', label: 'Dutch' },
    { value: 'german', label: 'German' }]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    const confirmPassword = confirmPasswordRef.current?.value ?? "";
    const firstName = firstNameRef.current?.value ?? "";
    const lastName = lastNameRef.current?.value ?? "";
    const prefLanguage = prefLanguageRef.current?.getValue()[0].value ?? "";
    var captcha = "";
    if (signupPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }

    if (isValidPassword && (password == confirmPassword)) {
        signupPasswordManager.signup({email, 'ulp-first-name': firstName, 'ulp-last-name': lastName, 'ulp-preferred-language': prefLanguage, password, captcha: signupPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
    }
    setIsLoading(false)
  };

      const emailChange = async () => {
          setIsLoading(true);
          console.log("in email change")
          window.location.href=signupPasswordManager.screen.editIdentifierLink
          //setIsLoading(false);
      };

  const [password, setPassword] = useState("")
  const [passwordAgain, setPasswordAgain] = useState("")
  const [isValidPassword, setIsValidPassword] = useState(false)
        const [isPasswordVisible, setIsPasswordVisible] = useState(false);
        const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  return (
          <>
          {isLoading && (
            <div className="flex-grow flex items-center justify-center">
            <Loader />
            </div>

          )}
      {signupPasswordManager.transaction.hasErrors === true && (
    <div className="mb-4">

    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          {signupPasswordManager.screen.texts.emailPlaceholder}
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 bg-gray-100 border border-black-300 rounded-md focus:outline-none"
          placeholder={signupPasswordManager.screen.texts.emailPlaceholder}
          value={signupPasswordManager.screen.data.email}
            onClick={emailChange}
            onFocus={emailChange}
          required
          defaultValue={signupPasswordManager.screen.data.email}
          ref={emailRef}
        />
      </div>


        <div className="mb-4">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            placeholder="Enter your first name"
            required
            autoFocus
            defaultValue={signupPasswordManager.untrustedData.submittedFormData['ulp-first-name'] || ''}
            ref={firstNameRef}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            placeholder="Enter your last name"
            required
            defaultValue={signupPasswordManager.untrustedData.submittedFormData['ulp-last-name'] || ''}
            ref={lastNameRef}
          />
        </div>


          <div className="mb-4">
            <label htmlFor="pref_language">Preferred Language</label>
            <Select<Option> defaultValue={signupPasswordManager.untrustedData.submittedFormData['ulp-preferred-language'] || ''} ref={prefLanguageRef} options={options} />

          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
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
                defaultValue={signupPasswordManager.untrustedData.submittedFormData['ulp-password'] || ''}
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
                defaultValue={signupPasswordManager.untrustedData.submittedFormData['ulp-password'] || ''}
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
                minLength={signupPasswordManager.transaction.passwordPolicy.minLength}
                value={password}
                onChange={(isValid) => {setIsValidPassword(isValid)}}
                valueAgain={passwordAgain}
        />
<div className="mt-4 space-y-2"></div>
      {signupPasswordManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={signupPasswordManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
      >
        Continue
      </button>
      </form>

    </div>
    )}

    </>
  );
};

