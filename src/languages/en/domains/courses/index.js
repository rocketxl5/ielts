import featureFile from './feature.en.json';
import baseFile from './base.en.json';
import pageFile from './page.en.json';
import singleFile from './single.en.json';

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
