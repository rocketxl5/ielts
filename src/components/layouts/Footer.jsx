import { Section } from '@components';
import { capitalize } from '@utils';

export const Footer = ({ sections, copyright }) => {
  return (
    <footer className="w-full min-w-[375px] max-w-screen-xl min-h-12 mx-auto mt-4 bg-slate-800 text-slate-100 rounded-t-md">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 py-8">
        {sections.map((section, i) => {
          const { type, ...rest } = section;
          const SectionComponent = Section.Footer[capitalize(type)];

          if (!SectionComponent) {
            console.warn(`No Footer Section component found for type: ${type}`);
            return null;
          }

          // Render the component with props spread from the rest of the section data
          return <SectionComponent key={i} {...rest} />;
        })}
      </div>
      <div className="text-center w-full text-xs font-semibold p-4">
        <p>{copyright.replace('{{year}}', new Date().getFullYear())}</p>
      </div>
    </footer>
  );
};
