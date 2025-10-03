type AuthLinksProps = {
    loginLink?: string;
  };
  
  export const AuthLinks: React.FC<AuthLinksProps> = ({ loginLink }) => (
    <div className="mt-6 flex justify-between">
      <a className="text-nextBlack hover:underline" href={loginLink}>
        Login
      </a>
    </div>
  );