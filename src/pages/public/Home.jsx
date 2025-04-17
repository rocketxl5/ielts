import { Page } from '../../components/Page';
import { Carousel } from '../../components/carousel/Carousel';
import { Scroller } from '../../components/scroller/Scroller';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero');
  const courses = translate('cards.courses');
  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      <Page title="common.appTitle">{<Scroller cardList={courses} />}</Page>
    </div>
  );
};
