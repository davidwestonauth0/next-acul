// components/LoginView.tsx
import React, { useState, ChangeEvent } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type WebAuthnChangeKeyNicknameViewProps = {
  webauthnChangeKeyNicknameManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnChangeKeyNicknameView: React.FC<WebAuthnChangeKeyNicknameViewProps> = ({
  webauthnChangeKeyNicknameManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const currentNickname = webauthnChangeKeyNicknameManager.screen.data?.nickname ?? 'Unknown Key';
  const texts = webauthnChangeKeyNicknameManager.screen.texts ?? {};
  const [newNickname, setNewNickname] = useState<string>(webauthnChangeKeyNicknameManager.screen.data?.nickname ?? '');

  const handleNicknameChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setNewNickname(event.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await webauthnChangeKeyNicknameManager.continueWithNewNickname({nickname: newNickname});
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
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
            <h2 className="text-1xl text-center font-bold mb-6">
              {webauthnChangeKeyNicknameManager.screen.texts.title}
            </h2>
            <p>
                {texts.description ?? `Update the nickname for your security key. The current nickname is "${currentNickname}".`}
            </p>
            <div className="mt-4 space-y-2"></div>

            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={webauthnChangeKeyNicknameManager.transaction.errors} />
            <form onSubmit={handleSubmit}>

              <div className="mb-4">
                <label
                  htmlFor="current-nickname"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {texts.currentNicknameLabel ?? 'Current Nickname'}
                </label>
                <input
                  id="current-nickname"
                  type="text"
                  value={currentNickname}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="code"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {texts.newNicknameLabel ?? 'New Nickname'}
                </label>
                <input
                  id="new-nickname"
                  name="nickname" // Important for form submission if not using JS for everything
                  type="text"
                  value={newNickname}
                  onChange={handleNicknameChange}
                  autoFocus
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={texts.newNicknamePlaceholder ?? 'Enter new nickname'}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Save Nickname
              </button>
            </form>



            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};
