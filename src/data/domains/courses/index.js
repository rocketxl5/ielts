import featureFile from './feature.data.json';
import baseFile from './base.data.json';
import pageFile from './page.data.json';
import singleFile from './single.data.json';

const { feature } = featureFile;
const { base } = baseFile;
const { page } = pageFile;
const { single } = singleFile;

const courses = {
  base,
  feature,
  page,
  single,
};

export default courses;
