import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
import { Carousel } from '../../components/carousel/Carousel';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const { translate } = useTranslationContext();
  const { mergedArrays } = useMergeArrays('slides');

  return (
    <div className="w-full">
      <Carousel slideList={mergedArrays} />
      <Page>
        <Title>{translate('home.title')}</Title>
      </Page>
    </div>
  );
};
