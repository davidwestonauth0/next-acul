import React, { useState } from "react";
import OrganizationPicker from "@auth0/auth0-acul-js/organization-picker";
import { OrgPickerView } from '../../../components/organizations/OrgPickerView';

const Login: React.FC = () => {
  const [orgPickerManager] = useState(() => new OrganizationPicker());
    console.log(orgPickerManager);
  

  const handleContinue = (organization: string) => {
      const mystate=orgPickerManager.transaction.state as string
   orgPickerManager.selectOrganization({organization, state: mystate})
  };

  return (
    <OrgPickerView
      orgPickerManager={orgPickerManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;