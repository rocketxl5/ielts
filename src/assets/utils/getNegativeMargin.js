export const getNegativeMargin = (gap) => {
    const pxToClass = {
      16: '-ml-4',
      24: '-ml-6',
      32: '-ml-8',
    };
  
    return pxToClass[gap] || '';
  };