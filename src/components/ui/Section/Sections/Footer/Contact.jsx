import { Anchor, Title } from '@components';

const Contact = ({ children, title, anchor }) => {
  return (
    <section>
      <Title variant="section" color="light" underline="light" margin="lg">
        {title}
      </Title>
      <div className="px-2">
        <Anchor {...anchor} />
      </div>
    </section>
  );
};

export default Contact;
