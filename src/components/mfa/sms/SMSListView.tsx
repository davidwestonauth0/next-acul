// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

type SMSListViewProps = {
  smsListManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (index: number) => void;
};

export const SMSListView: React.FC<SMSListViewProps> = ({
  smsListManager,
  onContinue,
}) => {
  console.log(smsListManager.user.enrolledPhoneNumbers);
  const handleBackAction = async () => {
    try {
      await smsListManager.backAction();
    } catch (error) {
      console.error("Failed to go back:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Verify your identity</h2>
            <p>Select phone number to use for 2FA</p>

            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={smsListManager.transaction.errors} />
            <div className="mb-4">
              {smsListManager.user.enrolledPhoneNumbers ? (
                <ul className="mb-4">
                  {smsListManager.user.enrolledPhoneNumbers?.map(
                    (item: any) => (
                      <li key={item.index} className="py-2">
                        <button
                          onClick={() => onContinue(item.id)}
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
  );
};
