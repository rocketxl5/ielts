import { CardGrid, Carousel, Page, Scroller } from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const courses = translate('scroller.courses.cards');
  // console.log(courses);
  
 const {cards, title, type} = courses;

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      {<Scroller cardType={type} cardList={cards} />}
      <Page></Page>
    </div>
  );
};
   // ***** ALTERNATE CODE ***** //
            // Object.keys(baseItem).forEach(key => {
            //     const baseValue = baseItem[key];
            //     const langValue = langItem[key];

            //     if (
            //       Array.isArray(baseValue) &&
            //       baseValue.every(child => typeof child === 'object' && child !== null)
            //   ) {
            //       merged[key] = recursiveMerge(langValue, baseValue, `${path}.${key}`);
            //   } else if (typeof baseValue === 'object' && baseValue !== null && !Array.isArray(baseValue)) {
            //       merged[key] = deepMergeObjects(baseValue, langValue || {});
            //   }
            // });
