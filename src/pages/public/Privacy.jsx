import { Page, Title } from '@components';
import { useTranslationContext } from '@contexts';

export const Privacy = () => {
  const { translate } = useTranslationContext();
  const privacy = translate('privacy.page');
  const { clauses } = privacy;
  console.log(clauses);

  // const { translate } = useTranslationContext();
  // const privacy = translate('privacy');

  // const { title, intro, clauses } = privacy;

  return (
    <Page hasTitle={false}>
      <div className="text-sm">
        <div className="flex flex-col gap-8 lg:px-4">
          {clauses.map((clause, i) => {
            const { enumeration = null, paragraph, title } = clause;

            return (
              <div key={i} className="flex flex-col gap-4">
                <Title as="h1" className="section-title__center--dark">
                  {title}
                </Title>
                <div>
                  <p
                    dangerouslySetInnerHTML={{ __html: paragraph }}
                    className="pl-2"
                  />
                </div>
                {enumeration &&
                  enumeration.map((item, j) => {
                    const { list, paragraph } = item;
                    return (
                      <div key={j}>
                        <p
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                          className="pl-2"
                        />
                        <div className="pl-4">
                          {list.map((item, l) => {
                            return (
                              <p
                                key={l}
                                dangerouslySetInnerHTML={{
                                  __html: item.text,
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>
      {/* <div className="text-sm">
        <p dangerouslySetInnerHTML={{ __html: intro }} className="" />
        <div className="flex flex-col gap-8 mt-8">
          {clauses.map((clause, i) => {
            <div key={i} className="flex flex-col gap-4">
              <Title className="clause">{clause.title}</Title>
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
