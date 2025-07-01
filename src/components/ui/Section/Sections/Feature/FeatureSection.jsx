import { Title } from '@components';

const featureVariant = {
  base: '',
  main: 'relative bg-gradient-to-br from-sky-400 to-slate-100 py-4 px-6 sm:px-12 mb-8 text-gray-800 rounded-xl shadow-lg',
};

const FeatureSection = ({ children, title, variant = base }) => {
  return (
    <section className={`${featureVariant[variant]}`}>
      <Title as="h2" className="title-lg__center--dark my-8">
        {title}
      </Title>
      {children}
    </section>
  );
};

export default FeatureSection;
