import React, { useState } from "react";
import ResetPasswordEmail from '@auth0/auth0-acul-js/reset-password-email';
import { ResetPasswordEmailView } from '../../../components/reset-password/ResetPasswordEmailView';

const Login: React.FC = () => {
  const [resetPasswordEmailManager] = useState(() => new ResetPasswordEmail());
  console.log(resetPasswordEmailManager);

  return (
    <ResetPasswordEmailView
      resetPasswordEmailManager={resetPasswordEmailManager}
    />
  );
};

export default Login;