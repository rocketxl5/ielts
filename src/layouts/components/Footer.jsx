import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
export const Footer = () => {
    const { translate } = useTranslationContext();
  return <p>{translate('common.appCopyRight')}</p>;
};
