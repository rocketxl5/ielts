import featureFile from './feature.zh.json';
import baseFile from './base.zh.json';
import pageFile from './page.zh.json';
import singleFile from './single.zh.json';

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
