import React from 'react';

export const PasskeyGuide: React.FC = () => {
  const iconColor = "#484848";

  return (
    <div className="w-full max-w-[500px] flex flex-col space-y-8">

      {/* Item 1: Fingerprint */}
      <div className="flex items-start gap-5">
        <div className="flex-shrink-0 mt-1">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke={iconColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 6" />
            <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
            <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
            <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
            <path d="M8.65 22c.21-.66.45-1.32.57-2" />
            <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
            <path d="M2 16h.01" />
            <path d="M21.8 16c.2-2 .131-5.354 0-6" />
            <path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#111] leading-tight mb-1">
            No need to remember a password
          </h3>
          <p className="text-sm text-[#484848] leading-relaxed">
            With passkeys, you can use things like your fingerprint or face to login.
          </p>
        </div>
      </div>

      {/* Item 2: Devices */}
      <div className="flex items-start gap-5">
        <div className="flex-shrink-0 mt-1">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke={iconColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <path d="M12 18h.01" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#111] leading-tight mb-1">
            Works on all of your devices
          </h3>
          <p className="text-sm text-[#484848] leading-relaxed">
            Passkeys will automatically be available across your synced devices.
          </p>
        </div>
      </div>

      {/* Item 3: Shield */}
      <div className="flex items-start gap-5">
        <div className="flex-shrink-0 mt-1">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke={iconColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#111] leading-tight mb-1">
            Keep your account safer
          </h3>
          <p className="text-sm text-[#484848] leading-relaxed">
            Passkeys offer state-of-the-art phishing resistance.
          </p>
        </div>
      </div>

    </div>
  );
};

export default PasskeyGuide;