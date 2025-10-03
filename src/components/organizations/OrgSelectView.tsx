
// components/LoginView.tsx
import React, { useRef } from 'react';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';

type OrgSelectViewProps = {
  orgSelectManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (org: string) => void;
};

export const OrgSelectView: React.FC<OrgSelectViewProps> = ({
  orgSelectManager,
  onContinue
}) => {
     const orgRef = useRef<HTMLInputElement>(null);
      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
         const org = orgRef.current?.value ?? "";
         onContinue(org);
       };

   return (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />

    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Organization Name</h2>
          <p>Enter organization name</p>
                            <div className="mt-4 space-y-2"></div>

        <div className="mt-4 space-y-2"></div>
        <ErrorMessage errors={orgSelectManager.transaction.errors} />
        <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
           One time code
          </label>
          <input
            type="text"
            id="org"
            autoFocus
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter the organization name"
            required
            ref={orgRef}
          />
        </div>
      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        Continue
      </button>
      </form>

      <div className="border-t border-gray-300 my-4" />



        </div>
      </div>
    </div>
  </div>
);
};