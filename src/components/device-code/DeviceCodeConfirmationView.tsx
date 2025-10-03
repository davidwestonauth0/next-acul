// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type DeviceCodeConfirmationViewProps = {
  deviceCodeConfirmationManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const DeviceCodeConfirmationView: React.FC<DeviceCodeConfirmationViewProps> = ({
  deviceCodeConfirmationManager,
    }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);


   const handleConfirm = async (): Promise<void> => {
      setIsLoading(true);
      try {
        await deviceCodeConfirmationManager.confirm();
      } catch (err) {
      } finally {
        setIsLoading(false);
      }
    };

   const handleCancel = async (): Promise<void> => {
      setIsLoading(true);
      try {
        await deviceCodeConfirmationManager.cancel();
      } catch (err) {
      } finally {
        setIsLoading(false);
      }
    };


  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Device Confirmation</h2>
            <p>
              Please confirm this is the code displayed on your device.
            </p>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={deviceCodeConfirmationManager.transaction.errors} />
            <form>
              <div className="mb-4">
                <label
                  htmlFor="code"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Secure code
                </label>
                <input
                  type="code"
                  id="code"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled
                  value={deviceCodeConfirmationManager.screen?.data?.textCode ?? ''}
                />
              </div>
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Continue
              </button>
                <button
                  onClick={handleCancel}
                  disabled={isLoading}
                  className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
                >
                  Continue
                </button>
            </form>
            <div className="mt-4 space-y-2"></div>

            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
