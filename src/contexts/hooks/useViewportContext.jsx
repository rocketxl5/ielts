import { useContext } from 'react';
import { ViewportContext } from '../ViewportContext';

export const useViewportContext = () => {
    const context = useContext(ViewportContext);
    
    if (context === undefined) {
        throw new Error('useViewportContext must be used within a ViewportProvider');
    }
    
    return context;
}