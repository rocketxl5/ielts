import { Anchor, Title } from '@components';

const Contact = ({ children, title, anchor }) => {
  // const { href, label, className } = link;

  return (
    <section>
      <Title as="h3" className="title-md__left--light">
        {title}
      </Title>
      <div className="px-2">
        <Anchor {...anchor} />
        {/* <LinkBtn {...link} /> */}
        {/* <a
          href={`mailto:${href}`}
          className="inline-block bg-slate-100 text-stone-800 rounded-xl px-5 py-2 font-bold shadow-sm hover:bg-slate-200 transition"
        >
          {label}
        </a> */}
      </div>
    </section>
  );
};

export default Contact;
