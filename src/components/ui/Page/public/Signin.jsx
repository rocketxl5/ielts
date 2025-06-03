import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input, Logo, PageWrapper } from '@components';
import { useTranslationContext } from '@contexts';
import image from '../../../../assets/images/logo_dark.png';

export const Signin = () => {
  const { translate } = useTranslationContext();
  const signin = translate('signin.page');
  console.log(signin);

  const { button, inputs, link, text, title } = signin;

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
    <PageWrapper hasTitle={false}>
      <form
        onSubmit={handleSubmit}
        className="max-w-sm mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-4"
      >
        <div className="w-2/3 mx-auto mb-10">
          <Logo logo={image} isNav={false} />
          <h2 className="mt-8 text-xl font-semibold text-center">{title}</h2>
        </div>
        {inputs.map(({ name, ...rest }) => (
          <Input
            key={name}
            name={name}
            {...rest}
            value={form[name]}
            onChange={handleChange}
          />
        ))}

        <button
          type="submit"
          // className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          className={button.className}
        >
          {button.label}
        </button>
        <p className="text-sm text-center text-gray-600">
          {text}
          <Link to="/signup" className="ml-2 text-sky-700 hover:underline">
            {link.label}
          </Link>
        </p>
      </form>
    </PageWrapper>
  );
};
