"use client";

import { useEffect, useState } from "react";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = "ssuxuluxe-cookie-consent";

const defaultPreferences: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [preferences, setPreferences] =
    useState<CookiePreferences>(defaultPreferences);

  useEffect(() => {
    const savedConsent = localStorage.getItem(STORAGE_KEY);

   if (!savedConsent) {setVisible(true);}
  }, []);

  const savePreferences = (selected: CookiePreferences) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));

    setPreferences(selected);
    setVisible(false);
  };

  const acceptAll = () => {
    savePreferences({
      essential: true,
      analytics: true,
      marketing: true,
    });
  };

  const rejectNonEssential = () => {
    savePreferences({
      essential: true,
      analytics: false,
      marketing: false,
    });
  };

  const togglePreference = (
    category: "analytics" | "marketing"
  ) => {
    setPreferences((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  };

  if (!visible) return null;

  return (
    <div className="cookie-overlay">
      <div
        className="cookie-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
      >
        <span className="cookie-label">
          SSUXULUXE HAIR
        </span>

        <h2 id="cookie-title">
          Your Privacy Matters
        </h2>

        <p className="cookie-description">
          We use cookies to improve your shopping experience,
          understand how visitors use our website, and provide
          relevant content. You can choose which cookies to accept.
        </p>

        <a href="/cookies-policy" className="cookie-policy-link">
          Read our Cookie Policy
        </a>

        {customizing && (
          <div className="cookie-preferences">

            <div className="cookie-preference">
              <div>
                <h4>Essential Cookies</h4>
                <p>Required for basic website functionality.</p>
              </div>

              <input type="checkbox" checked disabled />
            </div>

            <div className="cookie-preference">
              <div>
                <h4>Analytics Cookies</h4>
                <p>Help us understand how visitors use our store.</p>
              </div>

              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={() => togglePreference("analytics")}
              />
            </div>

            <div className="cookie-preference">
              <div>
                <h4>Marketing Cookies</h4>
                <p>Help us deliver relevant advertisements.</p>
              </div>

              <input
                type="checkbox"
                checked={preferences.marketing}
                onChange={() => togglePreference("marketing")}
              />
            </div>

          </div>
        )}

        <div className="cookie-actions">
          <button
            className="cookie-accept"
            onClick={acceptAll}
          >
            Accept All
          </button>

          <button
            className="cookie-reject"
            onClick={rejectNonEssential}
          >
            Reject Non-Essential
          </button>

          {customizing ? (
            <button
              className="cookie-customize"
              onClick={() => savePreferences(preferences)}
            >
              Save Preferences
            </button>
          ) : (
            <button
              className="cookie-customize"
              onClick={() => setCustomizing(true)}
            >
              Customize
            </button>
          )}
        </div>

      </div>
    </div>
  );
}