import React, { useRef, useState, useEffect } from 'react';
import AuthChallenge from "../AuthChallenge";
import Select, { SelectInstance } from "react-select";
//import axios from 'axios'
import Loader from "../Loader";
import PasswordChecklist from "react-password-checklist"

type SignupFormProps = {
  signupIdManager: any;
};

export const SignupForm: React.FC<SignupFormProps> = ({
  signupIdManager,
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
  const [password, setPassword] = useState("")
  const [passwordAgain, setPasswordAgain] = useState("")
  const [isValidPassword, setIsValidPassword] = useState(false)
        const [isPasswordVisible, setIsPasswordVisible] = useState(false);
        const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

    const options: Option[] = [
        { value: 'english', label: 'English' },
      { value: 'spanish', label: 'Spanish' },
      { value: 'dutch', label: 'Dutch' },
      { value: 'german', label: 'German' }]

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

//   async function findUserByEmail(email: string) {
//
//       try {
//         // Use await to wait for the axios GET request to complete.
//         const response = await axios.get('https://customer-api.threedemos.westondemos.co.uk/check-email?email='+email);
//
//         // The data from the response is available in the 'data' property.
//         console.log('✅ API call successful. Data received:');
//         console.log(JSON.stringify(response.data, null, 2));
//         console.log(response.data.length);
//
//         return response.data.length;
//       } catch (error: any) {
//         if (error.response) {
//           // The request was made and the server responded with a non-2xx status code
//
//         } else if (error.request) {
//           // The request was made but no response was received
//           console.error('Error: No response received from the server.', error.request);
//         } else {
//           // Something else happened in setting up the request
//           console.error('Error:', error.message);
//         }
//         return 0;
//         }
//   }


//       const handleChange = async () => {
//           console.log("in change");
//           const username = emailRef.current?.value ?? "";
//               if (username !== "") {
//               setIsLoading(true);
//               var length = await findUserByEmail(username);
//
//               if (length == 0) {
//                   var captcha = "";
//                   if (signupIdManager.screen.isCaptchaAvailable) {
//                       captcha = (document.getElementById('captcha') as HTMLInputElement).value
//                   }
//                   signupIdManager.signup({username, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})
//
//               } else {
//                   window.location.href=signupIdManager.screen.signupLink+"&email_override="+username
//                   //document.getElementById("dynamic-register").style="display;block"
//
//               }
//               setIsLoading(false)
//           }
//       };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
        const password = passwordRef.current?.value ?? "";
        const confirmPassword = confirmPasswordRef.current?.value ?? "";
        const firstName = firstNameRef.current?.value ?? "";
        const lastName = lastNameRef.current?.value ?? "";
        const prefLanguage = prefLanguageRef.current?.getValue()[0].value ?? "";
    //const results = await findUserByEmail(email);

 //   if (results == 0) {
        var captcha = "";
        if (signupIdManager.screen.isCaptchaAvailable) {
            captcha = (document.getElementById('captcha') as HTMLInputElement).value
        }
        if (isValidPassword && (password == confirmPassword)) {
            signupIdManager.signup({email, 'ulp-first-name': firstName, 'ulp-last-name': lastName, 'ulp-preferred-language': prefLanguage, 'ulp-password': password, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})
        }
        //signupIdManager.signup({email, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})

//     } else {
//         window.location.href=signupIdManager.screen.loginLink+"&email_override="+email;
//
//     }
    setIsLoading(false);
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
              Email or Customer Number
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              autoFocus
              required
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
                          minLength={signupIdManager.transaction.passwordPolicy.minLength}
                          value={password}
                          onChange={(isValid) => {setIsValidPassword(isValid)}}
                          valueAgain={passwordAgain}
                  />


          {signupIdManager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge
                siteKey={signupIdManager.screen.captcha.siteKey}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
          >
            {signupIdManager.screen.texts.buttonText}
          </button>
      </form>
    </div>
    </>
  );
};