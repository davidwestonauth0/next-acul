import React, { useState } from "react";
import LoginIdInstance from "@auth0/auth0-acul-js/login-id";
import { LoginView } from '../../components/login/LoginView';

const Login: React.FC = () => {
  const [loginIdManager] = useState(() => new LoginIdInstance());
   console.log(loginIdManager);
  

  return (
    <LoginView
      loginIdManager={loginIdManager}
    />
  );
};

export default Login;