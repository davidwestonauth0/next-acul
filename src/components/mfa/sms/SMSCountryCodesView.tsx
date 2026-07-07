import React, { useState } from "react";
import MfaCountryCodes from "@auth0/auth0-acul-js/mfa-country-codes";
import PhoneInput from "react-country-phone-input";
import { AuthScreen, Button } from "../../ui";
import "react-country-phone-input/lib/style.css";

const SMSCountryCodesView: React.FC = () => {
  const [manager] = useState(() => new MfaCountryCodes());
  const [submitting, setSubmitting] = useState(false);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const country = (manager.transaction.countryCode || "us").toLowerCase();

  const handleCountrySelect = async (
    _value: string,
    data: any,
  ) => {
    setSubmitting(true);
    try {
      await manager.selectCountryCode({
        country_code: data.countryCode.toUpperCase(),
        phone_prefix: data.dialCode,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoBack = async () => {
    setSubmitting(true);
    try {
      await manager.goBack();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Country code"}
      title={texts.title ?? "Choose your country"}
      subtitle={texts.description ?? "Search for and select your country code."}
      errors={manager.transaction.errors}
    >
      <div className="mb-6">
        <label className="acul-label">Select country code</label>
        <PhoneInput
          country={country}
          enableSearch
          countryCodeEditable={false}
          disableCountryCode={false}
          onChange={handleCountrySelect}
        />
      </div>
      <Button variant="ghost" onClick={handleGoBack} loading={submitting}>
        {texts.backText ?? "Go back"}
      </Button>
    </AuthScreen>
  );
};

export default SMSCountryCodesView;
