import { Section } from '../../components/Section/Section';
// import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Footer = ({ sections }) => {
  // const { translate } = useTranslationContext();

  return (
    <footer className="w-full min-w-[375px] max-w-[1024px] min-h-12 mx-auto mt-4 bg-slate-800 text-slate-100">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 py-8">
        {sections.map((section, i) => (
          <Section
            key={i}
            section={section}
            // icons={translate('icons.social')}
          />
        ))}
      </div>
      <div className="text-center w-full text-xs p-4">
        {/* <p>{translate('common.app.title')}</p> */}
      </div>
    </footer>
  );
};
