// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import PhoneInput from "react-country-phone-input";
import { WelcomeSection } from "../../WelcomeSection";
import "react-country-phone-input/lib/style.css";

type VoiceEnrollViewProps = {
  voiceEnrollManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (phone: string) => void;
};

//const phone = phoneRef.current?.value ?? "";

export const VoiceEnrollView: React.FC<VoiceEnrollViewProps> = ({
  voiceEnrollManager,
  onContinue,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  var code = voiceEnrollManager.transaction.countryCode || "us";
  var prefix = voiceEnrollManager.transaction.countryPrefix || "1";
  code = code.toLowerCase();
  console.log(code);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = phoneRef.current?.value ?? "";
    onContinue(phone);
  };

  const handlePickCountryCode = async () => {
    await voiceEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    await voiceEnrollManager.tryAnotherMethod();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">
              Provide your phone number
            </h2>
            <p>Enter a phone number for use with 2FA</p>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={voiceEnrollManager.transaction.errors} />
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="countryCode"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Country Code
                </label>
                <PhoneInput
                  country={code}
                  enableSearch={true}
                  countryCodeEditable={false}
                  value={prefix}
                  inputClass="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disableCountryCode={true}
                  onClick={handlePickCountryCode}
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="phone"
                  id="phone"
                  autoFocus
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your phone number"
                  required
                  ref={phoneRef}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Continue
              </button>
            </form>
            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleTryAnotherMethod}
                className="text-nextBlack hover:underline"
                href="#"
              >
                Try another method
              </a>
            </div>
            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
