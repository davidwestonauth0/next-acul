type AuthLinksProps = {
    resetPasswordLink?: string;
  };
  
  export const AuthLinks: React.FC<AuthLinksProps> = ({ resetPasswordLink }) => (
    <div>
      <a className="text-nextBlack text-sm font-bold text-left hover:underline" href={resetPasswordLink}>
        Forgotten Password
      </a>
    </div>
  );