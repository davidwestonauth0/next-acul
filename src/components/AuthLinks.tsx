type AuthLinksProps = {
    resetPasswordLink?: string;
  };
  
  export const AuthLinks: React.FC<AuthLinksProps> = ({ resetPasswordLink }) => (
    <div>
      <a className="text-nextBlack text-left hover:underline" href={resetPasswordLink}>
        Forgotten your password?
      </a>
    </div>
  );