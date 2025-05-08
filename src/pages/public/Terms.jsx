import { Page } from '../../components/Page';
import { Title } from '../../components/title/Title';
// import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Terms = () => {
  // const { translate } = useTranslationContext();
  // const terms = translate('terms');

  // const { title, clauses } = terms;

  return (
    <Page>
      {/* <div className="text-sm">
        <Title variant="page">{title}</Title>
        <div className="flex flex-col gap-8 lg:px-4">
          {clauses.map((clause, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Title variant="clause">{clause.title}</Title>
              <div>
                {clause.text ? (
                  <p
                    dangerouslySetInnerHTML={{ __html: clause.text }}
                    className="pl-2"
                  />
                ) : (
                  clause.articles.map((article, j) => (
                    <div key={j} className="flex flex-col gap-4 px-4 mb-4">
                      <Title variant="article">{article.title}</Title>
                      {article.text ? (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: article.text,
                          }}
                          className="px-2"
                        />
                      ) : (
                        article.sections.map((section, k) => (
                          <div key={k} className="flex flex-col gap-4 mb-4">
                            <Title variant="section">{section.title}</Title>
                            <div
                              dangerouslySetInnerHTML={{
                                __html: section.text,
                              }}
                              className="px-2"
                            />

                            {section.subsection &&
                              section.subsection.map((item, l) => (
                                <div key={l} className="flex flex-col gap-2">
                                  <div
                                    dangerouslySetInnerHTML={{
                                      __html: item.title,
                                    }}
                                  />
                                  <ul>
                                    {item.list.map((item, m) => (
                                      <li
                                        key={m}
                                        dangerouslySetInnerHTML={{
                                          __html: item,
                                        }}
                                        className="pl-4"
                                      />
                                    ))}
                                  </ul>
                                  {item.text && (
                                    <div
                                      dangerouslySetInnerHTML={{
                                        __html: item.text,
                                      }}
                                      className="px-2 mt-4"
                                    />
                                  )}
                                </div>
                              ))}
                          </div>
                        ))
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </Page>
  );
};
