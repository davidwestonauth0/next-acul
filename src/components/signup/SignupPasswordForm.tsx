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
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  interface Option {
    value: string;
    label: string;
  }
  const prefLanguageRef = useRef<SelectInstance<Option> | null>(null);

    useEffect(() => {
        setIsLoading(false);
  //       if (loginPasswordManager.untrustedData.submittedFormData['ulp-password'] && loginPasswordManager.transaction.hasErrors === false) {
  //           const username = userNameRef.current?.value ?? "";
  //           const password = loginPasswordManager.untrustedData.submittedFormData['ulp-password'];
  //
  //           const rememberDevice = loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']
  //           var captcha = "";
  //           if (loginPasswordManager.screen.isCaptchaAvailable) {
  //               captcha = (document.getElementById('captcha') as HTMLInputElement).value
  //           }
  //           loginPasswordManager.login({username, password, 'ulp-remember-me': rememberDevice, captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
  //       } else {
  //         setIsLoading(false);
  //       }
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
    console.log(isValidPassword);
    console.log(confirmPassword)
    if (isValidPassword) {
        signupPasswordManager.signup({email, 'ulp-first-name': firstName, 'ulp-last-name': lastName, 'ulp-preferred-language': prefLanguage, password, captcha: signupPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
    }
    setIsLoading(false)
  };

  const [password, setPassword] = useState("")
  const [passwordAgain, setPasswordAgain] = useState("")
  const [isValidPassword, setIsValidPassword] = useState(false)
  const [isLoading, setIsLoading] = useState<boolean>(true);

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
          {signupPasswordManager.screen.texts.emailPlaceholder}
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
          placeholder={signupPasswordManager.screen.texts.emailPlaceholder}
          value={signupPasswordManager.screen.data.email}
          disabled
          required
          defaultValue={signupPasswordManager.screen.data.email}
          ref={emailRef}
        />
        {signupPasswordManager.screen.data.inviter==null &&
            <div>
            <a
                href={signupPasswordManager.screen.links.edit_identifier}
                className="text-nextBlack hover:underline"
            >
               {signupPasswordManager.screen.texts.editEmailText}
            </a>
            </div>
        }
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
            ref={lastNameRef}
          />
        </div>


          <div className="mb-4">
            <label htmlFor="pref_language">Preferred Language</label>
            <Select<Option> ref={prefLanguageRef} options={options} />

          </div>

        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Password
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
                minLength={signupPasswordManager.transaction.passwordPolicy.minLength}
                value={password}
                onChange={(isValid) => {setIsValidPassword(isValid)}}
                valueAgain={passwordAgain}
        />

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
    </>
  );
};

