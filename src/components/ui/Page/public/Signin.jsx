import { useState } from 'react';
import { Input, PageWrapper } from '@components';

export const Signin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  console.log('sigin');
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Logging in with:', form);
    // Handle login logic here
  };

  return (
    <PageWrapper hasTitle={false}>
      <form
        onSubmit={handleSubmit}
        className="max-w-sm mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-4"
      >
        <h2 className="text-xl font-semibold text-center">Login</h2>
        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />
        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
        />
        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Sign In
        </button>
      </form>
    </PageWrapper>
  );
};
