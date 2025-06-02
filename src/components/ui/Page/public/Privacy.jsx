import { PageWrapper, Title } from '@components';
import { useTranslationContext } from '@contexts';

export const Privacy = () => {
  const { translate } = useTranslationContext();
  const privacy = translate('privacy.page');
  const { clauses } = privacy;
  return (
    <PageWrapper hasTitle={false}>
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
    </PageWrapper>
  );
};
