import { Title } from '@components';

const PageSection = ({ children, title }) => {
  return (
    <section className="mb-16">
      <Title as="h2" className="title-lg__center--dark mb-8">
        {title}
      </Title>
      <div className="px-2">{children}</div>
    </section>
  );
};

export default PageSection;
