// components/LoginView.tsx
import React, { useEffect, useRef } from "react";
import { LoginPasswordForm } from "./LoginPasswordForm";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";
import auth0 from 'auth0-js';

type LoginPasswordViewProps = {
  loginPasswordManager: any;
};

export const LoginPasswordView: React.FC<LoginPasswordViewProps> = ({
  loginPasswordManager,
}) => {
  // Use a ref to store the webAuth instance so it persists across renders
  const webAuthRef = useRef<any>(null);

  useEffect(() => {
      var config = JSON.parse(
        decodeURIComponent(escape(window.atob('@@config@@')))
      );
        console.log(config);
    // Initialize WebAuth only once when the component mounts
    // Assuming 'auth0' is available on the window object via a CDN script in your HTML head
    if (auth0) {
      webAuthRef.current = new auth0.WebAuth({
        domain: 'login.next.westondemos.co.uk',
        clientID: 'F16Xf3jaHCNO3s0DM88KvknXlz58A4FC',
        redirectUri: 'https://zero.westondemos.co.uk/api/auth/callback',
        responseType: 'code',
        scope: 'openid profile email',
        state: loginPasswordManager.transaction.state,
        _intstate: 'fixedstate'
      });
    }
  }, [loginPasswordManager.transaction.state]);

  const handleSocialLogin = async (connection: string) => {
    try {
      await loginPasswordManager.federatedLogin({
        connection,
        ["ulp-test"]: "test",
      });
    } catch (error) {
      console.error("Social login failed:", error);
    }
  };

  const handleLegacyTestLogin = () => {
    if (!webAuthRef.current) return;

    const databaseConnection = 'Username-Password-Authentication';
    const username = "test";
    const password = "Auth0Dem0!";

    webAuthRef.current.login({
      realm: databaseConnection,
      username: username,
      password: password,
    }, function(err: any) {
      if (err) {
        console.error("WebAuth login error:", err);
      }
    });
  };

  return (
    <div>
      <TopBanner />
      <div className="flex min-h-screen bg-white-100">
        <WelcomeSection />

        <div className="w-full md:w-1/2 flex flex-col p-8">
          <div className="flex-grow flex justify-center">
            <div className="w-full max-w-md">
              <div className="flex items-center">
                <a href="https://zero.westondemos.co.uk/" className="text-black mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </a>
              </div>

              <h2 className="text-xl text-center font-bold mb-6">
                {loginPasswordManager.screen.texts.title}
              </h2>

              <h2 className="text-xl text-center font-bold mb-6">
                Existing Customers
              </h2>

              <ErrorMessage errors={loginPasswordManager.transaction.errors} />

              <div className="mt-4">
                <LoginPasswordForm loginPasswordManager={loginPasswordManager} />
              </div>

              <h2 className="text-xl text-center font-bold mb-6">
                New Customers
              </h2>

              <div className="mt-4 space-y-2">
                <a href={loginPasswordManager.screen.signupLink}>
                  <button className="w-full bg-black uppercase text-white py-2 px-4 rounded-md transition duration-300">
                    {loginPasswordManager.screen.texts.signupActionLinkText}
                  </button>
                </a>
              </div>

                                <div className="mt-4">
                                  <button
                                    onClick={handleLegacyTestLogin}
                                    className="w-full bg-white text-blue-600 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition duration-300"
                                  >
                                    TEST (via WebAuth)
                                  </button>
                                </div>

              {loginPasswordManager.transaction.alternateConnections &&
                loginPasswordManager.transaction.alternateConnections.length > 0 && (
                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">
                        {loginPasswordManager.screen.texts.separatorText}
                      </span>
                    </div>
                  </div>



                  <div className="mt-6 grid gap-3">
                    {loginPasswordManager.transaction.alternateConnections.map((connection: any) => (
                      <button
                        key={connection.name}
                        onClick={() => handleSocialLogin(connection.name)}
                        className="w-full bg-white text-gray-700 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition duration-300"
                      >
                        {connection.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};