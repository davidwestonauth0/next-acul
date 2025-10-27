// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type SMSListViewProps = {
  smsListManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const SMSListView: React.FC<SMSListViewProps> = ({ smsListManager }) => {
  console.log(smsListManager.user.enrolledPhoneNumbers);
  const handleBackAction = async () => {
    try {
      await smsListManager.backAction();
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
                {smsListManager.screen.texts.title}
              </h2>
              <p>{smsListManager.screen.texts.description}</p>

              <div className="mt-4 space-y-2"></div>
              <ErrorMessage errors={smsListManager.transaction.errors} />
              <div className="mb-4">
                {smsListManager.user.enrolledPhoneNumbers ? (
                  <ul className="mb-4">
                    {smsListManager.user.enrolledPhoneNumbers?.map(
                      (item: any) => (
                        <li key={item.index} className="py-2">
                          <button
                            onClick={() =>
                              smsListManager.selectPhoneNumber({
                                index: item.id,
                              })
                            }
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                          >
                            {item.phoneNumber}
                          </button>
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <p>No phone numbers enrolled.</p>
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
