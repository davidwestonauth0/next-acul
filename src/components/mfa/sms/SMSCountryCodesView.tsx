import React from "react";
import MfaCountryCodes from "@auth0/auth0-acul-js/mfa-country-codes";
import PhoneInput from "react-country-phone-input";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";
import "react-country-phone-input/lib/style.css";

const SMSCountryCodesView: React.FC = () => {
  const mfaCountryCodes = new MfaCountryCodes();
  var code = mfaCountryCodes.transaction.countryCode || "us";
  code = code.toLowerCase();

  const handleCountrySelect = async (
    data: any,
  ) => {
    try {
      await mfaCountryCodes.selectCountryCode({
        country_code: data.countryCode.toUpperCase(),
        phone_prefix: data.dialCode,
      });
    } catch (error) {
      console.error("Failed to select country code:", error);
    }
  };

  const handleGoBack = async () => {
    try {
      await mfaCountryCodes.goBack();
    } catch (error) {
      console.error("Failed to go back:", error);
    }
  };

  <PhoneInput
    country={code}
    enableSearch={true}
    countryCodeEditable={false}
    disableCountryCode={false}
    onChange={handleCountrySelect}
  />;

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
                {mfaCountryCodes.screen?.texts?.title}
              </h2>
              <div className="mt-4 space-y-2"></div>
              <div className="mb-4">
                <label
                  htmlFor="code"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Select country code
                </label>
                <PhoneInput
                  country={code}
                  enableSearch={true}
                  countryCodeEditable={false}
                  disableCountryCode={false}
                  onChange={handleCountrySelect}
                />
              </div>
              <button
                onClick={handleGoBack}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Go Back
              </button>
              <div className="border-t border-gray-300 my-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SMSCountryCodesView;
