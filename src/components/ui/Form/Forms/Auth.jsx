import { Link } from 'react-router-dom';
import { Input, Label, Logo } from '@components';
import { useAuthForm, useGoBack } from '@/hooks';
import { logoDark } from '@images';

const FIELD_SETS = {
  signin: [],
  signup: []
};

  const handleAuthSubmit = async (formData) => {
    // Submit to backend or validate
    console.log('Form submitted:', formData);
    // throw { fieldErrors: { email: 'Email already in use' } }; // example error
  }

const Auth = ({ back, button, fields, link, text, title, type }) => {
  const goBack = useGoBack();
  const {
    form,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
  } = useAuthForm(fields, handleAuthSubmit);

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto p-6 bg-white rounded-xl shadow space-y-4"
    >
      {/* 👇 Back link */}
      <button type="button" onClick={goBack} className={back.className}>
        {back.label}
      </button>
      <div className="pb-4 w-3/5 mx-auto">
        <Logo logo={logoDark} isNav={false} />
      </div>
      <div className="space-y-4 pb-4">
        {fields.map(({ name, label, isRequired, ...rest }) => (
          <div key={name} className="w-full">
            <Label htmlFor={name} required={isRequired}>
              {label}
            </Label>
            <Input
              name={name}
              value={form[name]}
              onChange={handleChange}
              {...rest}
            />
          </div>
        ))}
      </div>

      <button type="submit" className={`mb-4 ${button.className}`}  disabled={isSubmitting}>
        {!isSubmitting ? button.label : 'Submitting...'}
      </button>
      <p className="text-sm text-center text-gray-600">
        {text}
        <Link to={link.to} className="ml-2 text-sky-700 hover:underline">
          {link.label}
        </Link>
      </p>
    </form>
  );
};

export default Auth
