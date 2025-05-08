import { Page } from '../../components/Page';
import { Title } from '../../components/title/Title';
// import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Privacy = () => {
  // const { translate } = useTranslationContext();
  // const privacy = translate('privacy');

  // const { title, intro, clauses } = privacy;

  return (
    <Page>
      {/* <div className="text-sm">
        <Title variant="page">{title}</Title>
        <p dangerouslySetInnerHTML={{ __html: intro }} className="" />
        <div className="flex flex-col gap-8 mt-8">
          {clauses.map((clause, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Title variant="clause">{clause.title}</Title>
              <div
                dangerouslySetInnerHTML={{ __html: clause.paragraph }}
                className="pl-2"
              />
              {clause.list && (
                <ul className="pl-2">
                  {clause.list.map((item, j) => (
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
      </div> */}
    </Page>
  );
};
