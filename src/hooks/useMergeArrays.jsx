import { useMemo } from 'react';
import data from '../data/index';
import { useTranslationContext } from '../contexts/translation/useTranslationContext';
import { mergeArrays } from '../assets/utils/mergeArrays';
import { getTopKey } from '../assets/utils/getTopKey';
import { getByDotNotation } from '../assets/utils/getByDotNotation';

export const useMergeArrays = (type) => {
  const { translate } = useTranslationContext();
  const mergedArray = useMemo(() => {
    const cache = new Map();
    if (!cache.has(type)) {
      const translated = translate(type);
      const updated = getByDotNotation(data, type);
      const merged = mergeArrays(updated, translated, getTopKey(type));
      cache.set(type, merged);
    }
    return cache.get(type);
  }, [type, translate]);

  return mergedArray;
};
