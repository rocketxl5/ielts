import { Title } from '@components';

const PageSection = ({ children, title }) => {
  console.log(title);
  

  return (
    <section>
      <Title as="h2" className="title-lg__center--dark">
        {title}
      </Title>
      <div className="px-2">
        {children}
      </div>
    </section>
  );
};

export default PageSection;
