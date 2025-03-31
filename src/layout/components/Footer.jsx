import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
export const Footer = () => {
    const { translate } = useTranslationContext();
  return <p className="text-center">{translate('common.appCopyRight')}</p>;
};
