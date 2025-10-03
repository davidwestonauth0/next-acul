
import React from 'react';
import { WelcomeSection } from '../WelcomeSection';

type BrowserCapabilitiesViewProps = {
  browserCapsManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: () => void;
};

export const BrowserCapabilitiesView: React.FC<BrowserCapabilitiesViewProps> = ({
  onContinue
}) => {

  onContinue();

  return (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />

    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">

        </div>
      </div>
    </div>
  </div>


);
};