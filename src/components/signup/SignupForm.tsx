import React, { useRef, useState, useEffect } from 'react';
import AuthChallenge from "../AuthChallenge";
import axios from 'axios'
import Loader from "../Loader";

type SignupFormProps = {
  signupIdManager: any;
};

export const SignupForm: React.FC<SignupFormProps> = ({
  signupIdManager,
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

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

  async function findUserByEmail(email: string) {

      try {
        // Use await to wait for the axios GET request to complete.
        const response = await axios.get('https://customer-api.threedemos.westondemos.co.uk/check-email?email='+email);

        // The data from the response is available in the 'data' property.
        console.log('✅ API call successful. Data received:');
        console.log(JSON.stringify(response.data, null, 2));
        console.log(response.data.length);

        return response.data.length;
      } catch (error: any) {
        if (error.response) {
          // The request was made and the server responded with a non-2xx status code

        } else if (error.request) {
          // The request was made but no response was received
          console.error('Error: No response received from the server.', error.request);
        } else {
          // Something else happened in setting up the request
          console.error('Error:', error.message);
        }
        return 0;
        }
  }


      const handleChange = async () => {
          console.log("in change");
          const username = emailRef.current?.value ?? "";
              if (username !== "") {
              setIsLoading(true);
              var length = await findUserByEmail(username);

              if (length == 0) {
                  var captcha = "";
                  if (signupIdManager.screen.isCaptchaAvailable) {
                      captcha = (document.getElementById('captcha') as HTMLInputElement).value
                  }
                  signupIdManager.signup({username, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})

              } else {
                  window.location.href=signupIdManager.screen.signupLink+"&email_override="+username
                  //document.getElementById("dynamic-register").style="display;block"

              }
              setIsLoading(false)
          }
      };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
    const results = await findUserByEmail(email);

    if (results == 0) {
        var captcha = "";
        if (signupIdManager.screen.isCaptchaAvailable) {
            captcha = (document.getElementById('captcha') as HTMLInputElement).value
        }
        signupIdManager.signup({email, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})

    } else {
        window.location.href=signupIdManager.screen.loginLink+"&email_override="+email;

    }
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
              onBlur={handleChange}
              required
              ref={emailRef}
            />
          </div>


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