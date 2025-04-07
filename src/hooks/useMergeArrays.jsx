import { useState, useEffect } from 'react';
import { useTranslationContext } from '../contexts/hooks/useTranslationContext';
import { mergeArrays } from '../assets/utils/mergeArrays';
import data from '../data/index';

export const useMergeArrays = (type) => {
  const [mergedArrays, setMergedArrays] = useState(null);
  const { translate } = useTranslationContext();  

  useEffect(() => {    
    if (type) {
      setMergedArrays(mergeArrays(data[type], translate(type), type));
    }
  }, [type, translate]);

  return { mergedArrays };
};