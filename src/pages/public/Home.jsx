import { Page } from '../../components/Page';
import { Carousel } from '../../components/carousel/Carousel';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const { mergedArrays } = useMergeArrays('slides');

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {mergedArrays && <Carousel slideList={mergedArrays} />}
      <Page title="common.appTitle">{}</Page>
    </div>
  );
};
