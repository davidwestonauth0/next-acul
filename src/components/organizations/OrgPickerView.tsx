// components/LoginView.tsx
import React from 'react';
import { WelcomeSection } from '../WelcomeSection';

type OrgPickerViewProps = {
  orgPickerManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (organization: string) => void;
};

export const OrgPickerView: React.FC<OrgPickerViewProps> = ({
  orgPickerManager,
  onContinue
}) => {

  onContinue(orgPickerManager.user.organizations[0].organizationId ?? '')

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