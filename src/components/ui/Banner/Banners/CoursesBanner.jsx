import { Button, Title } from '@components';
import { Banner } from '../Banner';

const CoursesBanner = ({
  button,
  features,
  layout,
  text,
  title,
  titleSize,
  variant,
}) => {
  //   const {  } = banner;
  return (
    <Banner layout={layout} variant={variant}>
      <div className="h-full">
        <div className="grid grid-cols-2 gap-6 h-full">
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex justify-center items-center bg-white/20 rounded-lg text-center"
            >
              <div>
                <div className="text-3xl font-bold">{feature.hook}</div>
                <div className="text-base">{feature.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Title variant="hero" color="light">
          {title}
        </Title>
        <p className="text-responsive-base mb-6 text-center">{text}</p>
        <Button.Base
          size="xl"
          type={button.type}
          variant={button.variant}
          to={button.to}
        >
          {button.label}
        </Button.Base>
      </div>
    </Banner>
  );
};

export default CoursesBanner;
