import { useMemo } from 'react';
import data from '../data/index';
import { useTranslationContext } from '../contexts/hooks/useTranslationContext';
import { mergeArrays } from '../assets/utils/mergeArrays';

export const useMergeArrays = (type) => {
  const { translate } = useTranslationContext();

  const mergedArray = useMemo(() => {
    const translated = translate(type);
    return mergeArrays(data[type], translated, type);
  }, [type, translate]);

  return mergedArray;
};
