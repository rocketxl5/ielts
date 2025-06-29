import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input, Label, Loader, Logo } from '@components';
import { useAuthForm, useCaptcha, useGoBack } from '@/hooks';
import { useAuthContext } from '@contexts';
import { logoDark } from '@images';
import { submitAuthForm, validateAuthForm } from './utils';

const Auth = ({
  back = null,
  button,
  fields,
  link,
  text = '',
  title = '',
  type,
}) => {
  // const showCaptcha = type === 'signup';
  // const useHCaptcha = false;
  const navigate = useNavigate();
  const goBack = useGoBack();
  const { login } = useAuthContext();

  console.log(fields);
  

  const handleAuthSubmit = async (formData) => {
    const validationErrors = validateAuthForm(formData, fields);
    if (Object.keys(validationErrors).length > 0) {
      throw { fieldErrors: validationErrors };
    }

    if (showCaptcha && !useHCaptcha) {
      await triggerCaptcha(); // get reCAPTCHA token
      if (!captchaToken) {
        setCaptchaError('Please complete the CAPTCHA');
        throw { fieldErrors: {} };
      }
    }
    await submitAuthForm(formData, type, login); // passing type in case submit depends on it

    if (type === 'signup') {
      navigate('/code');
    } else {
      navigate('/');
    }
  };
  const {
    form,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
    resetForm,
    setErrors,
  } = useAuthForm(fields, handleAuthSubmit);

  const {
    captchaToken,
    setCaptchaError,
    captchaError,
    captchaComponent,
    resetCaptcha,
    showCaptcha,
    triggerCaptcha,
    isDetecting,
    useHCaptcha,
  } = useCaptcha(type === 'signup');

  useEffect(() => {
    resetForm(); // Clears form when switching between 'signin' and 'signup'
    resetCaptcha();
  }, [type]);

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto p-6 bg-white rounded-xl shadow space-y-4"
      noValidate
    >
      {
        /* 👇 Back link */
        back && (
          <button type="button" onClick={goBack} className={back.className}>
            {back.label}
          </button>
        )
      }
      <div className="pb-4 w-3/5 mx-auto">
        <Logo logo={logoDark} isNav={false} />
      </div>
      <div className="space-y-4 pb-4">
        {fields.map(
          ({
            name,
            label,
            isRequired,
            invalidMsg,
            matchMsg,
            requiredMsg,
            // spreading these props to prevent error in Input
            matchesField,
            type,
            ...rest
          }) => {
            const errorMessage = errors[name];
            return (
              <div key={name} className="w-full">
                <Label
                  htmlFor={name}
                  required={isRequired}
                  label={!errorMessage ? label : errorMessage}
                  hasError={!!errorMessage}
                ></Label>
                <Input
                  key={name} // 👈 forces reset on form switch
                  name={name}
                  value={form[name] ?? ''}
                  error={!!errorMessage}
                  onChange={handleChange}
                  onFocus={() =>
                    setErrors((prev) => ({
                      ...prev,
                      [name]: '', // clear this field’s error
                    }))
                  }
                  {...rest}
                />
              </div>
            );
          }
        )}
      </div>

      {captchaComponent && (
        <div className="w-full flex justify-center">
          <div className="transform scale-90 4xsm:scale-[1.1] origin-bottom-top mb-2 max-w-[280px] w-full">
            {captchaComponent}
          </div>
        </div>
      )}

      <button
        type="submit"
        className={`mb-4 ${button.className}`}
        disabled={isSubmitting || isDetecting}
      >
        {!isSubmitting ? button.label : <Loader size="sm" />}
      </button>
      <div>
        <p className="text-sm text-center text-gray-600">
          {text}
          <Link to={link.to} className="ml-2 text-sky-700 hover:underline">
            {link.label}
          </Link>
        </p>
      </div>
    </form>
  );
};

export default Auth;
