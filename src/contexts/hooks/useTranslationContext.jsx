import { useContext } from 'react';
import { TranslationContext } from '../TranslationContext';

export const useTranslationContext = () => {
    const context = useContext(TranslationContext);
    
    if (context === undefined) {
        throw new Error('useTranslationContext must be used within a TranslationProvider');
    }
    
    return context;
}