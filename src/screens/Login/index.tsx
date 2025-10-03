import React, { useState } from "react";
import LoginInstance from "@auth0/auth0-acul-js/login";
import { LoginAndPasswordView } from '../../components/login/LoginAndPasswordView';

const Login: React.FC = () => {
  const [loginManager] = useState(() => new LoginInstance());
   console.log(loginManager);

  return (
    <LoginAndPasswordView
      loginManager={loginManager}
    />
  );
};

export default Login;