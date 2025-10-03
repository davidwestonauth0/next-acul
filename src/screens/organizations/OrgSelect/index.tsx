import React, { useState } from "react";
import OrganizationSelection from '@auth0/auth0-acul-js/organization-selection';
import { OrgSelectView } from '../../../components/organizations/OrgSelectView';

const Login: React.FC = () => {
  const [orgSelectManager] = useState(() => new OrganizationSelection());
    console.log(orgSelectManager);
  

  const handleContinue = (organization: string) => {
   orgSelectManager.continueWithOrganizationName({organizationName: organization})
  };

  return (
    <OrgSelectView
      orgSelectManager={orgSelectManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;