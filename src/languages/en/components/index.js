import heroSlides from './hero/SLIDES.json'
import coursesCards from './scroller/cards/COURSES.en.json'
import socialIcons from './icon/SOCIAL.json'
import appIcons from './icon/NAV.json'

const components = {
    hero: {
        slide: heroSlides.hero.slide
    },
    scroller: {
        courses: {
            cards: coursesCards.scroller.courses
        }
    },
    social: {
        icon: socialIcons.social.icon,
    },
    app: {
        icon: appIcons.app.icon
        }
}

export default components