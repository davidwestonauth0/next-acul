import React, { useRef } from 'react';

type VerifyPhoneFormProps = {
  onContinue: (code: string) => void;
  onBack: () => void;
  onResend: () => void;
};

export const VerifyPhoneForm: React.FC<VerifyPhoneFormProps> = ({
  onContinue,
  onResend,
  onBack
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const code = codeRef.current?.value ?? "";
    onContinue(code);
  };

  return (
    <div className="mb-4">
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
            onClick={onBack}
            className="text-nextBlack hover:underline"
        >
            Back
        </a></p>
        <p><a
            onClick={onResend}
            className="text-nextBlack hover:underline"
        >
            Resend
        </a></p>
      </div>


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