import React, { useState } from "react";
import ResetPasswordSuccessInstance from "@auth0/auth0-acul-js/reset-password-success";
import { ResetPasswordSuccessView } from '../../../components/reset-password/ResetPasswordSuccessView';

const Login: React.FC = () => {
  const [resetPasswordSuccessManager] = useState(() => new ResetPasswordSuccessInstance());
  console.log(resetPasswordSuccessManager);
  console.log(resetPasswordSuccessManager.screen);


  return (
    <ResetPasswordSuccessView
      resetPasswordSuccessManager={resetPasswordSuccessManager}
    />
  );
};

export default Login;