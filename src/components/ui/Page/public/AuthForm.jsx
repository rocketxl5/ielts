// import { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Input, Logo, PageWrapper } from '@components';
// import { useGoBack } from '@/hooks';
// import { useTranslationContext } from '@contexts';
// import images from '@images';

// export const AuthForm = () => {
//   const { translate } = useTranslationContext();
//   const form = translate();
//   const { button, back, inputs, link, text, title } = form;
//   const goBack = useGoBack();

//   const [form, setForm] = useState({
//     email: '',
//     password: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prevForm) => ({
//       ...prevForm,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Submitting:', form);
//     // Handle login logic here
//   };

//   return (
//     <PageWrapper hasTitle={false}>
//       <form
//         onSubmit={handleSubmit}
//         className="max-w-sm mx-auto p-6 bg-white rounded-xl shadow space-y-4"
//       >
//         {/* 👇 Back link */}
//         <button type="button" onClick={goBack} className={back.className}>
//           {back.label}
//         </button>
//         <div className="pb-4 w-3/5 mx-auto">
//           <Logo logo={image} isNav={false} />
//         </div>
//         {inputs.map(({ name, ...rest }) => (
//           <Input
//             key={name}
//             name={name}
//             {...rest}
//             value={form[name]}
//             onChange={handleChange}
//           />
//         ))}

//         <button
//           type="submit"
//           // className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//           className={button.className}
//         >
//           {button.label}
//         </button>
//         <p className="text-sm text-center text-gray-600">
//           {text}
//           <Link to={link.to} className="ml-2 text-sky-700 hover:underline">
//             {link.label}
//           </Link>
//         </p>
//       </form>
//     </PageWrapper>
//   );
// };
