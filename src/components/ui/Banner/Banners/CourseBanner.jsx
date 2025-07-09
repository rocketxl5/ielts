import { Button, Title } from '@components';
import { Banner } from '../Banner';

const CourseBanner = ({
  button,
  features,
  layout,
  text,
  title,
  titleSize,
  variant,
}) => {
  return <Banner layout={layout} variant={variant}></Banner>;
};

export default CourseBanner;
