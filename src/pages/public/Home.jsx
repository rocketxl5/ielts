import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { Carousel } from '../../components/carousel/Carousel';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const { translate } = useTranslationContext();
  const { mergedArrays } = useMergeArrays('slides');

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {mergedArrays && <Carousel slideList={mergedArrays} />}
      <Page>
        <Title>{translate('home.title')}</Title>
      </Page>
    </div>
  );
};
