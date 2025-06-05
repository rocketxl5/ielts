import { deepMergeObjects, isObject } from '@/utils';
// import { mergeItemsByKey } from './index';

export const smartMergeSection = (langSection, dataSection, path = '') => {
  // const result = { ...dataSection };

  // for (const key in dataSection) {
  //   const dataVal = dataSection[key];
  //   const langVal = langSection?.[key];

  //   if (Array.isArray(dataVal)) {
  //     // Check if it's an array of objects with a common merge key
  //     if (dataVal.every(item => isObject(item))) {
  //       // Use merge key hint or default to "type"
  //       const mergeKey = dataVal[0]._mergeKey || 'type';
  //       result[key] = mergeItemsByKey(langVal, dataVal, mergeKey, `${path}.${key}`);
  //     } else {
  //       // Primitive arrays: just override if lang provides one
  //       result[key] = Array.isArray(langVal) ? langVal : dataVal;
  //     }
  //   } else if (isObject(dataVal)) {
  //     result[key] = smartMergeSection(langVal || {}, dataVal, `${path}.${key}`);
  //   } else {
  //     result[key] = langVal ?? dataVal;
  //   }
  // }

  // return result;
};
