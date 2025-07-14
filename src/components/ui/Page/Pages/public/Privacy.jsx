import { Title } from '@components';
import { Page } from '@pages';
import { useTranslationContext } from '@contexts';

const Privacy = () => {
  const { translate } = useTranslationContext();
  const privacy = translate('privacy.page');
  const { clauses } = privacy;
  return (
    <Page hasTitle={false}>
      <div className="text-sm">
        <div className="flex flex-col gap-8 lg:px-4">
          {clauses.map((clause, i) => {
            const { enumeration = null, paragraph, title } = clause;
            return (
              <div key={i} className="flex flex-col gap-4">
                <Title variant="section" align="center">
                  {title}
                </Title>
                <div className="px-4 sm:px-8">
                  <p
                    dangerouslySetInnerHTML={{ __html: paragraph }}
                    className="pl-2"
                  />
                </div>
                {enumeration &&
                  enumeration.map((item, j) => {
                    const { list, paragraph } = item;
                    return (
                      <div key={j} className="px-4 sm:px-8">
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
    </Page>
  );
};

export default Privacy;
