import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Privacy = () => {
  const { translate } = useTranslationContext();
  const privacy = translate('privacy');
  console.log(privacy);

  const { title, intro, sections } = privacy;

  return (
    <Page title={title}>
      <div className="text-sm">
        <Title variant="page">{title}</Title>
        <p dangerouslySetInnerHTML={{ __html: intro }} className="" />
        <div className="flex flex-col gap-8 mt-8">
          {sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Title variant="section">{section.title}</Title>
              {/* <h2 className="text-2xl font-bold">{section.title}</h2> */}
              <p
                dangerouslySetInnerHTML={{ __html: section.content }}
                className="pl-2"
              />
              {section.list && (
                <ul className="pl-2">
                  {section.list.map((item, j) => (
                    <li
                      key={j}
                      className="mb-2"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
};
