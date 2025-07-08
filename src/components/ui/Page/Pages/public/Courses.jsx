import { Banner, Page, Title } from '@components';
import { useProfileContext } from '@contexts';
import { Button } from '../../../Button';

const Courses = () => {
  const { courses } = useProfileContext();
  const page = courses.page;
  const { banner } = page;
  console.log(banner);
  const { button, features, layout, text, title, titleSize, variant } = banner;
  return (
    <Page hasTitle={false} layout="wide">
      <Banner layout={layout} variant={variant}>
        <div>
          <Title variant="banner">{title}</Title>
          <p className="text-xl mb-6">{text}</p>
          <Button.Base
            size="xl"
            type={button.type}
            variant={button.variant}
            to={button.to}
          >
            {button.label}
          </Button.Base>
        </div>
        <div className="h-full">
          <div className="grid grid-cols-2 gap-6 h-full">
            {features.map((feature, i) => (
              <div className="flex justify-center items-center bg-white/20 rounded-lg text-center">
                <div>
                  <div className="text-3xl font-bold">{feature.hook}</div>
                  <div className="text-base">{feature.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Banner>
    </Page>
  );
};

export default Courses;
