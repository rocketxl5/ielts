import { Banner, Button, Page, Title } from '@components';
import { useProfileContext } from '@contexts';

const Courses = () => {
  const { courses } = useProfileContext();
  const page = courses.page;
  const { banner, sections } = page;
  console.log(banner);
  // const { button, features, layout, text, title, titleSize, variant } = banner;
  return (
    <Page hasTitle={false} layout="wide">
      <Banner.Courses {...banner} />
      <div className="grid grid-cols-2 gap-4"></div>
    </Page>
  );
};

export default Courses;
