type AuthLinksProps = {
    resetPasswordLink?: string;
  };
  
  export const AuthLinks: React.FC<AuthLinksProps> = ({ resetPasswordLink }) => (
    <div style={{ textAlign : 'center' }}>
      <a className="text-nextBlack hover:underline" href={resetPasswordLink}>
        Forgotten your password?
      </a>
    </div>
  );