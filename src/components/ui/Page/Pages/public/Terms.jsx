import { NewTitle } from '@components';
import { Page } from '@pages';
import { useTranslationContext } from '@contexts';

const Terms = () => {
  const { translate } = useTranslationContext();
  const terms = translate('terms.page');
  const { clauses } = terms;

  return (
    <Page hasTitle={false}>
      <div className="text-sm">
        <div className="flex flex-col gap-8 lg:px-4">
          {clauses.map((clause, i) => {
            const { articles = null, paragraph, title } = clause;
            // console.log(paragraph);
            return (
              <div key={i} className="flex flex-col gap-4">
                <NewTitle preset="section" align="center">
                  {title}
                </NewTitle>
                <div>
                  <p
                    dangerouslySetInnerHTML={{ __html: paragraph }}
                    className="pl-2"
                  />
                  {articles &&
                    articles.map((article, j) => {
                      const { paragraph, sections, title } = article;
                      // console.log(article);
                      return (
                        <article key={j} className="mb-8 px-4 sm:px-8">
                          <NewTitle preset="article" underline="medium">
                            {title}
                          </NewTitle>
                          <div>
                            <p
                              dangerouslySetInnerHTML={{ __html: paragraph }}
                            />
                          </div>
                          {sections &&
                            sections.map((section, k) => {
                              // console.log(section);
                              const { paragraph, enumeration, title } = section;
                              return (
                                <section key={k} className="px-4 sm:px-8">
                                  <NewTitle preset="paragraph">
                                    {title}
                                  </NewTitle>
                                  <div>
                                    <p
                                      dangerouslySetInnerHTML={{
                                        __html: paragraph,
                                      }}
                                    />
                                  </div>
                                  {enumeration &&
                                    enumeration.map((item, l) => {
                                      const { list, paragraph, title } = item;
                                      // console.log(paragraph);
                                      return (
                                        <div key={l} className="px-4 sm:px-8">
                                          {title && (
                                            <NewTitle preset="list">
                                              {title}
                                            </NewTitle>
                                          )}
                                          <div className="flex flex-col gap-2 pl-4 pb-4 text-responsive-xsm">
                                            {list.map((item, m) => {
                                              return (
                                                <p
                                                  key={m}
                                                  dangerouslySetInnerHTML={{
                                                    __html: item.text,
                                                  }}
                                                />
                                              );
                                            })}
                                          </div>
                                          <p
                                            dangerouslySetInnerHTML={{
                                              __html: paragraph,
                                            }}
                                          />
                                        </div>
                                      );
                                    })}
                                </section>
                              );
                            })}
                        </article>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Page>
  );
};

export default Terms;
