import React, { useState } from "react";
import LoginPasswordInstance from "@auth0/auth0-acul-js/login-password";
import { LoginPasswordView } from '../../components/login/LoginPasswordView';

const Login: React.FC = () => {
  const [loginPasswordManager] = useState(() => new LoginPasswordInstance());
  console.log(loginPasswordManager);


  return (
    <LoginPasswordView
      loginPasswordManager={loginPasswordManager}
    />
  );
};

export default Login;