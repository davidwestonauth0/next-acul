
import React from 'react';
import MfaCountryCodes from '@auth0/auth0-acul-js/mfa-country-codes';
import PhoneInput from 'react-country-phone-input'
import { WelcomeSection } from '../../WelcomeSection';
import 'react-country-phone-input/lib/style.css'


const SMSCountryCodesView: React.FC = () => {
  const mfaCountryCodes = new MfaCountryCodes();
  var code = mfaCountryCodes.transaction.countryCode || "us"
  code = code.toLowerCase();
  console.log(code);

  const handleCountrySelect = async (
    value: string,
    data: any,
    event: any,
    formattedValue: string
    ) => {
    try {
        console.log(data);
        console.log(event);
        console.log(formattedValue);
        console.log(value);
        await mfaCountryCodes.selectCountryCode({
          country_code: data.countryCode.toUpperCase(),
          phone_prefix: data.dialCode,
        });
    } catch (error) {
      console.error('Failed to select country code:', error);
    }
  };

  const handleGoBack = async () => {
    try {
      await mfaCountryCodes.goBack();
    } catch (error) {
      console.error('Failed to go back:', error);
    }
  };


      <PhoneInput
        country={code}
        enableSearch={true}
        countryCodeEditable={false}
        disableCountryCode={false}
        onChange={handleCountrySelect}
      />




  return (
   <div className="flex min-h-screen bg-gray-100">
       <WelcomeSection />

       <div className="w-full md:w-1/2 flex flex-col p-8">
         <div className="flex-grow flex items-center justify-center">
           <div className="w-full max-w-md">
             <h2 className="text-3xl font-bold mb-6">Select country code</h2>
           <div className="mt-4 space-y-2"></div>
           <div className="mb-4">
             <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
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
  );
};

export default SMSCountryCodesView;