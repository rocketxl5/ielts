import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input, Label, Logo } from '@components';
import { useGoBack } from '@/hooks';
import { logoDark } from '@images';

const Signin = ({ button, back, fields, link, text, title }) => {
  const goBack = useGoBack();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting:', form);
    // Handle login logic here
  };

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
              {...rest}
              value={form[name]}
              onChange={handleChange}
            />
          </div>
        ))}
      </div>

      <button type="submit" className={`mb-4 ${button.className}`}>
        {button.label}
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

export default Signin
