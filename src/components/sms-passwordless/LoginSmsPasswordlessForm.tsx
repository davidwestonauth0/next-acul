import React, { useRef } from 'react';

type LoginSmsPasswordlessFormProps = {
  onContinue: (username: string, otp: string, captcha: string) => void;
  onResend: () => void;
  isCaptchaAvailable: boolean;
  username: string;
  editLink: string;
  captchaImage?: string;
};

export const LoginSmsPasswordlessForm: React.FC<LoginSmsPasswordlessFormProps> = ({
  onContinue,
  onResend,
  editLink,
  username,
  isCaptchaAvailable,
  captchaImage
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const username = usernameRef.current?.value ?? "";
    const code = codeRef.current?.value ?? "";
    const captcha = captchaRef.current?.value ?? "";
    onContinue(username, code, captcha);
  };

  return (
    <div className="mb-4">
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="phone"
          id="phone"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your phone"
          value={username}
          disabled
          required
          ref={usernameRef}
        />
        <a
            href={editLink}
            className="text-nextBlack hover:underline"
        >
            Edit
        </a>
      </div>

      <div className="mb-4">
        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
          Code
        </label>
        <input
          type="text"
          id="code"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your code"
          required
          ref={codeRef}
        />
        <p><a
            onClick={onResend}
            className="text-nextBlack hover:underline"
        >
            Resend
        </a></p>
      </div>
      {isCaptchaAvailable && (
        <div className="mb-4 p-4 bg-gray-200 rounded-md flex items-center justify-center">
          <img src={captchaImage} alt="Captcha" />
          <input
            type="text"
            id="captcha"
            ref={captchaRef}
            placeholder="Enter the captcha"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        onClick={handleSubmit}
      >
        Continue
      </button>
    </div>
  );
};