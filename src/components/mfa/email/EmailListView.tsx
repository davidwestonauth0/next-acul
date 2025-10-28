// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type EmailListViewProps = {
  emailListManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const EmailListView: React.FC<EmailListViewProps> = ({
  emailListManager,
}) => {
  const handleBackAction = async () => {
    try {
      await emailListManager.backAction();
    } catch (error) {
      console.error("Failed to go back:", error);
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
                <a
                  href="https://zero.westondemos.co.uk/"
                  className="text-black mr-4"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                </a>
              </div>
              <h2 className="text-1xl text-center font-bold mb-6">
                {emailListManager.screen.texts.title}
              </h2>
              {emailListManager.screen.texts.description}

              <div className="mt-4 space-y-2"></div>
              <ErrorMessage errors={emailListManager.transaction.errors} />
              <div className="mb-4">
                {emailListManager.user.enrolledPhoneNumbers ? (
                  <ul className="mb-4">
                    {emailListManager.user.enrolledPhoneNumbers?.map(
                      (email: string, index: number) => (
                        <li key={index} className="py-2">
                          <button
                            onClick={() =>
                              emailListManager.selectMfaEmail({ index })
                            }
                            className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
                          >
                            {email}
                          </button>
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <p>No emails enrolled.</p>
                )}

                <div className="mt-4 space-y-2"></div>
                <div style={{ textAlign: "center" }}>
                  <a
                    onClick={handleBackAction}
                    className="text-nextBlack hover:underline"
                    href="#"
                  >
                    Back
                  </a>
                </div>
              </div>
              <div className="border-t border-gray-300 my-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
