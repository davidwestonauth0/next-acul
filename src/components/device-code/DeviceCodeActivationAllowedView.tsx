// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type DeviceCodeActivationAllowedViewProps = {
  deviceCodeActivationAllowedManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const DeviceCodeActivationAllowedView: React.FC<DeviceCodeActivationAllowedViewProps> = ({
  deviceCodeActivationAllowedManager,
    }) => {

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Device Code Activation Allowed</h2>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={deviceCodeActivationAllowedManager.transaction.errors} />
            <div className="mt-4 space-y-2"></div>

            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
