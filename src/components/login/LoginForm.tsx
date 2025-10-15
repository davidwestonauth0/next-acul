import React, { useRef, useState } from 'react';
import axios from 'axios'
// import { AuthLinks } from "../AuthLinks";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";

type LoginFormProps = {
  loginIdManager: any;
};

export const LoginForm: React.FC<LoginFormProps> = ({
  loginIdManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
//   const passwordRef = useRef<HTMLInputElement>(null);
//   const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [accountExists, setAccountExists] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function findUserByEmail(email: string) {

      try {
        // Use await to wait for the axios GET request to complete.
        const response = await axios.get('https://customer-api.threedemos.westondemos.co.uk/check-email?email='+email);

        // The data from the response is available in the 'data' property.
        console.log('✅ API call successful. Data received:');
        console.log(JSON.stringify(response.data, null, 2));
        console.log(response.data.length);
        if (response.data.length > 0) {
            setAccountExists(true)
            } else {
                console.log("fdsf")
                setAccountExists(false)
                }
            console.log(accountExists);
        return response.data;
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
        setAccountExists(false)
        return 0;
        }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      console.log("in suvmit");
    e.preventDefault();
    setIsLoading(true);
    const username = userNameRef.current?.value ?? "";
    //const password = passwordRef.current?.value ?? "";
    //const rememberDevice = rememberDeviceRef.current?.checked ?? false;

    await findUserByEmail(username);

    if (accountExists) {
        var captcha = "";
        if (loginIdManager.screen.isCaptchaAvailable) {
            captcha = (document.getElementById('captcha') as HTMLInputElement).value
        }
        loginIdManager.login({username, captcha: loginIdManager.screen.isCaptchaAvailable ? captcha : ""})

    } else {
       //

    }
    setIsLoading(false);
  };

    const handleChange = async () => {
        console.log("in change");
        const username = userNameRef.current?.value ?? "";
            if (username !== "") {
            //setIsLoading(true);
            await findUserByEmail(username);
            //setIsLoading(false);
            console.log(accountExists)
            //document.getElementById("password")?.focus();
            //passwordRef.current?.focus();

            if (accountExists) {
                var captcha = "";
                if (loginIdManager.screen.isCaptchaAvailable) {
                    captcha = (document.getElementById('captcha') as HTMLInputElement).value
                }
                loginIdManager.login({username, captcha: loginIdManager.screen.isCaptchaAvailable ? captcha : ""})

            } else {
                window.location.href=loginIdManager.screen.signupLink+"&email_override="+username
                //document.getElementById("dynamic-register").style="display;block"

            }
        }
    };

    const switchSignup = async () => {
        const username = userNameRef.current?.value ?? "";
            if (username !== "") {
                window.location.href=loginIdManager.screen.signupLink+"&email_override="+username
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
    <div className="mt-4 space-y-2"></div>
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          {loginIdManager.screen.texts.usernameOrEmailPlaceholder}
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
          required
          autoFocus
          onBlur={handleChange}
          disabled={isLoading}
          ref={userNameRef}
        />
      </div>

       {!accountExists && (
            <div className="mb-4">
              <p>
                It looks like you don't have an account.
                <a onClick={switchSignup} className="text-nextBlack hover:underline">
                  Signup now
                </a>
              </p>
            </div>
        )}



  <div className="mt-4 space-y-2"></div>
      {loginIdManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={loginIdManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
      >
        Continue
      </button>

    </form>

    </div>

    </>
  );
};




//       <div className="mb-4">
//         <label htmlFor="password" className="block text-sm font-medium text-black-700 mb-2">
//           {loginIdManager.screen.texts.passwordPlaceholder}
//         </label>
//         <input
//           type="password"
//           id="password"
//           disabled={isLoading}
//           ref={passwordRef}
//           className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
//         />
//       </div>
//
//       {loginIdManager.screen.links && (
//         <AuthLinks
//           resetPasswordLink={loginIdManager.screen.resetPasswordLink + "&ext-username=" + userNameRef.current?.value}
//         />
//       )}

//         <div className="mt-4 space-y-2"></div>
//       <div className="mb-4">
//         <label
//           htmlFor="rememberDevice"
//           className="block text-sm font-medium text-gray-700 mb-2"
//         >
//         <input
//           id="rememberDevice"
//           name="rememberDevice"
//           type="checkbox"
//           ref={rememberDeviceRef}
//           disabled={isLoading}
//           className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
//         />
//         Stay logged in on this device?
//         </label>
//       </div>
