import { useState, useEffect } from 'react';
import axios from 'axios';
import ReCAPTCHA from 'react-google-recaptcha';
import HCaptcha from '@hcaptcha/react-hcaptcha';

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
const HCAPTCHA_SITE_KEY = import.meta.env.VITE_HCAPTCHA_SITE_KEY;

export const useCaptcha = (showCaptcha = true) => {
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaError, setCaptchaError] = useState('');
  const [isDetecting, setIsDetecting] = useState(true);
  const [useHCaptcha, setUseHCaptcha] = useState(false);

  console.log(RECAPTCHA_SITE_KEY);
  console.log(HCAPTCHA_SITE_KEY);

  useEffect(() => {
    axios
      .get('https://ipapi.co/json/')
      .then((res) => {
        const isChina = res.data?.country_code === 'CN';
        setUseHCaptcha(isChina);
      })
      .catch(() => {
        setUseHCaptcha(false); // fallback to reCAPTCHA
      })
      .finally(() => {
        setIsDetecting(false);
      });
  }, []);

  // Called when user completes the captcha
  const onCaptchaChange = (token) => {
    setCaptchaToken(token);
    setCaptchaError('');
  };

  // Reset error or token
  const resetCaptcha = () => {
    setCaptchaToken(null);
    setCaptchaError('');
  };

  // The JSX to render captcha or null if not showing
  const captchaComponent = showCaptcha ? (
    <div className="mb-4">
      {useHCaptcha ? (
        <HCaptcha
          className="w-full"
          sitekey={HCAPTCHA_SITE_KEY}
          onVerify={onCaptchaChange}
          onExpire={() => setCaptchaToken(null)}
        />
      ) : (
        <ReCAPTCHA
          className="w-full"
          sitekey={RECAPTCHA_SITE_KEY}
          onChange={onCaptchaChange}
          onExpired={() => setCaptchaToken(null)}
        />
      )}
      {captchaError && (
        <p className="text-red-600 text-sm mt-1">{captchaError}</p>
      )}
    </div>
  ) : null;

  return {
    captchaToken,
    setCaptchaError,
    captchaError,
    captchaComponent,
    resetCaptcha,
    showCaptcha,
  };
};
