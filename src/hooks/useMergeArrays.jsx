import { useMemo } from 'react';
import data from '../data/index';
import { useTranslationContext } from '../contexts/translation/useTranslationContext';
import { mergeArrays } from '../assets/utils/mergeArrays';
import { getFirstKey } from '../assets/utils/getFirstKey';
import { getValueByPath } from '../assets/utils/getValueByPath';

export const useMergeArrays = (type) => {
  const { translate } = useTranslationContext();
  const array1 = getValueByPath(data, type);
  const array2 = translate(type);

  return useMemo(() => {
    return mergeArrays(array1, array2, getFirstKey(type));
  }, [array1, array2]);
};
