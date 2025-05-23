import heroSlides from './hero/SLIDES.json'
import scrollerCards from './scroller/cards/COURSES.en.json'

const components = {
    hero: {
        slide: heroSlides.hero.slide
    },
    scroller: {
        courses: {
            cards: scrollerCards.scroller.courses
        }
   }
}

export default components
