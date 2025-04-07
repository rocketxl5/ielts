import { Section } from '../../components/section/Section';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Footer = ({ sections }) => {
  const { translate } = useTranslationContext();

  return (
    <footer className="w-full min-w-[375px] max-w-[1563px] min-h-12 mx-auto mt-4 bg-slate-800 text-slate-100">
      <div className="w-full flex flex-col gap-8 px-6 py-8">
        {sections &&
          sections.map((section, i) => {
            return <Section key={i} section={section} />;
          })}
      </div>
      <div className="text-center w-full text-xs p-4">
        <p>{translate('common.appCopyRight')}</p>
      </div>
    </footer>
  );
};
