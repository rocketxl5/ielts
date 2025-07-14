import { Title } from '@components';

const PageSection = ({ children, title }) => {
  return (
    <section className="mb-16">
      <Title variant="section" align="center">
        {title}
      </Title>
      <div className="px-2">{children}</div>
    </section>
  );
};

export default PageSection;
