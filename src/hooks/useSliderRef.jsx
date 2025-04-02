import { useRef } from 'react';

const useSliderRef = () => {
    const sliderRef = useRef(null)
    return {sliderRef}
}

export default useSliderRef