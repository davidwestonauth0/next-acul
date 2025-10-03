import React, { useRef } from 'react';

type ResetPasswordFormProps = {
  onContinue: (resetPassword: string, reenterPassword: string, captcha: string) => void;
  isCaptchaAvailable: boolean;
  captchaImage?: string;
};

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  onContinue,
  isCaptchaAvailable,
  captchaImage
}) => {
  const resetPasswordRef = useRef<HTMLInputElement>(null);
  const reenterPasswordRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resetPassword = resetPasswordRef.current?.value ?? "";
    const reenterPassword = reenterPasswordRef.current?.value ?? "";
    const captcha = captchaRef.current?.value ?? "";
    onContinue(resetPassword, reenterPassword, captcha);
  };

  return (
    <div className="mb-4">
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="resetPassword" className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <input
          type="password"
          id="resetPassword"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter a new password"
          required
          ref={resetPasswordRef}
        />

      </div>

        <div className="mb-4">
          <label htmlFor="reenterPassword" className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            id="reenterPassword"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Re-enter your password"
            required
            ref={reenterPasswordRef}
          />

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
      >
        Continue
      </button>
      </form>
    </div>
  );
};