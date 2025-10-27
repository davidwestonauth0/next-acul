// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import PhoneInput from "react-country-phone-input";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";
import "react-country-phone-input/lib/style.css";

type PhoneEnrollViewProps = {
  phoneEnrollManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PhoneEnrollView: React.FC<PhoneEnrollViewProps> = ({
  phoneEnrollManager,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  const smsCheckRef = useRef<HTMLInputElement>(null);
  const voiceCheckRef = useRef<HTMLInputElement>(null);
  var code = phoneEnrollManager.transaction.countryCode || "us";
  var prefix = phoneEnrollManager.transaction.countryPrefix || "1";
  code = code.toLowerCase();
  console.log(code);

  const onContinue = (phone: string, type: "sms" | "voice") => {
    phoneEnrollManager.continueEnrollment({ phone, type });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = phoneRef.current?.value ?? "";
    const smsCheck = smsCheckRef.current?.checked ?? false;
    const voiceCheck = voiceCheckRef.current?.checked ?? false;
    if (voiceCheck) {
      onContinue(phone, "voice");
    } else if (smsCheck) {
      onContinue(phone, "sms");
    }
  };

  const handlePickCountryCode = async () => {
    await phoneEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    await phoneEnrollManager.tryAnotherMethod();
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
                {phoneEnrollManager.screen.texts.title}
              </h2>
              <p>{phoneEnrollManager.screen.texts.description}</p>
              <div className="mt-4 space-y-2"></div>
              <ErrorMessage errors={phoneEnrollManager.transaction.errors} />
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

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How do you want to receive the code?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1">
                      <input type="radio" value="sms" ref={smsCheckRef} />
                      Text message
                    </label>
                    <label className="flex items-center gap-1">
                      <input type="radio" value="voice" ref={voiceCheckRef} />
                      Voice call
                    </label>
                  </div>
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
    </div>
  );
};
