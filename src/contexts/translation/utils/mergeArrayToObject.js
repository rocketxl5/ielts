export const mergeArrayToObject = (langObj = {}, baseArray = []) => {
    console.log(langObj);
    console.log(baseArray);
    
    
 return baseArray.map(item => {
    const langItem = langObj?.[item.type] || {};
    return { ...item, ...langItem };
  });
}