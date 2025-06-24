import { useState, useEffect } from 'react';
import axios from 'axios';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
const HCAPTCHA_SITE_KEY = import.meta.env.VITE_HCAPTCHA_SITE_KEY;

export const useCaptcha = (showCaptcha = true) => {
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaError, setCaptchaError] = useState('');
  const [isDetecting, setIsDetecting] = useState(true);
  const [useHCaptcha, setUseHCaptcha] = useState(false);

  const { executeRecaptcha } = useGoogleReCaptcha();

  useEffect(() => {
    axios
      .get('https://ipapi.co/json/')
      .then((res) => {
        const isChina = res.data?.country_code === 'CN';
        setUseHCaptcha(isChina);
      })
      .catch(() => {
        setUseHCaptcha(false);
      })
      .finally(() => {
        setIsDetecting(false);
      });
  }, []);

  const triggerCaptcha = async (action = 'submit') => {
    if (useHCaptcha) return; // hCaptcha is handled via UI

    if (!executeRecaptcha) {
      setCaptchaError('reCAPTCHA not ready');
      return;
    }

    try {
      const token = await executeRecaptcha(action);
      setCaptchaToken(token);
      setCaptchaError('');
    } catch (err) {
      setCaptchaError('reCAPTCHA failed');
    }
  };

  const onCaptchaChange = (token) => {
    setCaptchaToken(token);
    setCaptchaError('');
  };

  const resetCaptcha = () => {
    setCaptchaToken(null);
    setCaptchaError('');
  };

  const captchaComponent = showCaptcha ? (
    <>
      {useHCaptcha && (
        <HCaptcha
          className="w-full"
          sitekey={HCAPTCHA_SITE_KEY}
          onVerify={onCaptchaChange}
          onExpire={() => setCaptchaToken(null)}
        />
      )}
      {captchaError && (
        <p className="text-red-600 text-sm mt-1">{captchaError}</p>
      )}
    </>
  ) : null;

  return {
    captchaToken,
    setCaptchaError,
    captchaError,
    captchaComponent,
    resetCaptcha,
    triggerCaptcha,
    isDetecting,
    showCaptcha,
  };
};
