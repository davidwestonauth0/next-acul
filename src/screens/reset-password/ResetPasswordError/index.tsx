import React, { useState } from "react";
import ResetPasswordError from '@auth0/auth0-acul-js/reset-password-error';
import { ResetPasswordErrorView } from '../../../components/reset-password/ResetPasswordErrorView';

const Login: React.FC = () => {
  const [resetPasswordErrorManager] = useState(() => new ResetPasswordError());
  console.log(resetPasswordErrorManager);


  return (
    <ResetPasswordErrorView
      resetPasswordErrorManager={resetPasswordErrorManager}
    />
  );
};

export default Login;