import React, { useRef } from 'react';
import axios from 'axios'
import AuthChallenge from "../AuthChallenge";

type LoginFormProps = {
  loginIdManager: any;
};

export const LoginForm: React.FC<LoginFormProps> = ({
  loginIdManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);

  async function findUserByEmail(email: string) {

      try {
        // Use await to wait for the axios GET request to complete.
        const response = await axios.get('https://customer-api.threedemos.westondemos.co.uk/check-email?email='+email);

        // The data from the response is available in the 'data' property.
        console.log('✅ API call successful. Data received:');
        console.log(JSON.stringify(response.data, null, 2));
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
        return [];
        }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const username = userNameRef.current?.value ?? "";
    const results = await findUserByEmail(username);

    if (results.length > 0) {
        var captcha = "";
        if (loginIdManager.screen.isCaptchaAvailable) {
            captcha = (document.getElementById('captcha') as HTMLInputElement).value
        }
        loginIdManager.login({username, captcha: loginIdManager.screen.isCaptchaAvailable ? captcha : ""})

    } else {
        window.location.href=loginIdManager.screen.signupLink+"&email_override="+username

    }
  };

    const handleChange = async () => {
        const username = userNameRef.current?.value ?? "";
            if (username !== "") {
            const results = await findUserByEmail(username);

            if (results.length > 0) {
                var captcha = "";
                if (loginIdManager.screen.isCaptchaAvailable) {
                    captcha = (document.getElementById('captcha') as HTMLInputElement).value
                }
                loginIdManager.login({username, captcha: loginIdManager.screen.isCaptchaAvailable ? captcha : ""})

            } else {
                window.location.href=loginIdManager.screen.signupLink+"&email_override="+username

            }
        }
    };

  return (
    <div className="mb-4">
    <div className="mt-4 space-y-2"></div>
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          {loginIdManager.screen.texts.emailPlaceholder}
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={loginIdManager.screen.texts.emailPlaceholder}
          required
          autoFocus
          onBlur={handleChange}
          ref={userNameRef}
        />
      </div>


      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
          {loginIdManager.screen.texts.passwordPlaceholder}
        </label>
        <input
          type="password"
          id="password"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled
        />
      </div>
      
      {loginIdManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={loginIdManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        {loginIdManager.screen.texts.buttonText}
      </button>
    </form>

    </div>
  );
};