import { useState, useEffect } from 'react';
import { useTranslationContext } from '../contexts/hooks/useTranslationContext';
import { mergeArrays } from '../assets/utils/mergeArrays';
import data from '../data/index';

export const useMergeData = (type) => {
  const [mergedData, setMergedData] = useState(null);
  const { translate } = useTranslationContext();

  useEffect(() => {
    if (type) {
      const attributeValues = data[type];
      const textValues = translate(type);
      setMergedData(mergeArrays(attributeValues, textValues));
    }
  }, [type, translate]);

  return { mergedData };
};
