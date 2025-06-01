export const getLowResUrl = (src) => {
  try {
    const url = new URL(src);
    url.searchParams.set('w', '32');     // tiny width
    url.searchParams.set('q', '10');     // low quality
    url.searchParams.set('blur', '50');  // add blur
    return url.toString();
  } catch (e) {
    console.warn('Invalid URL for low-res placeholder:', src);
    return src;
  }
};