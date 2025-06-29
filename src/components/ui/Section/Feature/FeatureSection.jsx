import { Title } from '@components';

const FeatureSection = ({ children, title }) => {
  return (
    <section className="relative bg-gradient-to-br from-white to-slate-100 py-4 px-6 sm:px-12 mb-8 text-gray-800 rounded-xl shadow-lg">
      <Title as="h2" className="title-lg__center--dark mb-8">
        {title}
      </Title>
      {children}
    </section>
  );
};

export default FeatureSection;
