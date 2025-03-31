import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { Carousel } from '../../components/Carousel/Carousel';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const { translate } = useTranslationContext();
  const { mergedArrays } = useMergeArrays('slides');

  return (
    <Page>
      {mergedArrays && <Carousel slidesData={mergedArrays} />}
      <main>
        <Title>{translate('home.title')}</Title>
      </main>
    </Page>
  );
};
