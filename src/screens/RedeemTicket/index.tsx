import React, { useState } from "react";
import RedeemTicket from "@auth0/auth0-acul-js/redeem-ticket";
import { RedeemTicketView } from '../../components/redeem-ticket/RedeemTicketView';

const Login: React.FC = () => {
  const [redeemTicketManager] = useState(() => new RedeemTicket());
    console.log(redeemTicketManager);
  

  const handleContinue = () => {
   redeemTicketManager.continue()
  };

  return (
    <RedeemTicketView
      onContinue={handleContinue}
    />
  );
};

export default Login;