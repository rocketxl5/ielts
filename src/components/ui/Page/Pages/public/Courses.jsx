import { Banner, Button, Page, Title } from '@components';
import { useProfileContext } from '@contexts';

const Courses = () => {
  const { courses } = useProfileContext();
  const page = courses.page;
  const { banner, sections } = page;
  console.log(sections);

  // const {}
  return (
    <Page hasTitle={false} layout="wide">
      <Banner.Courses {...banner} />
      <div className="grid grid-cols-2 gap-4">
        {sections.map((section, i) => {
          // const {title, features}
          <section key={i}></section>;
        })}
      </div>
    </Page>
  );
};

export default Courses;
