import { Anchor, Title } from '@components';

const Contact = ({ children, title, anchor }) => {
  return (
    <section>
      <Title as="h3" className="title-md__left--light">
        {title}
      </Title>
      <div className="px-2">
        <Anchor {...anchor} />
      </div>
    </section>
  );
};

export default Contact;
