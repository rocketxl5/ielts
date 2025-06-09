import { useCallback, useState } from 'react';
// onSubmit generic placeholder for any function passed to useAuthForm as 2nd argument
export const useAuthForm = (fields, onSubmit) => {
  const getInitialState = useCallback(() => {
    return fields.reduce((acc, { name }) => {
      acc[name] = '';
      return acc;
    }, {});
  }, [fields]);

  const [form, setForm] = useState(getInitialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      // Optional: insert client-side validation here
      await onSubmit(form); // Call the user-defined submit handler
    } catch (err) {
      console.log(err);
      
      // Optional: handle submission errors
      if (err?.fieldErrors) {
        setErrors(err.fieldErrors);
      } else {
        console.error(err);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(getInitialState());
    setErrors({});
  };

  return {
    form,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setForm,
    setErrors,
  };
};
