import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { Slider } from '../../components/Slider';
import { useMergeArrays } from '../../hook/useMergeArrays';

export const Home = () => {
  const { mergedArrays } = useMergeArrays('slides');

  return (
    <div className="w-full">
      <Slider slideList={mergedArrays} />
      <Page>
        <Title>IELTS7 online</Title>
      </Page>
    </div>
  );
};
