// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type DeviceCodeActivationDeniedViewProps = {
  deviceCodeActivationDeniedManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const DeviceCodeActivationDeniedView: React.FC<DeviceCodeActivationDeniedViewProps> = ({
  deviceCodeActivationDeniedManager,
    }) => {

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Device Activation Denied</h2>
            <p>
              We are not able to activate your device.
            </p>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={deviceCodeActivationDeniedManager.transaction.errors} />
            <div className="mt-4 space-y-2"></div>

            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
