import heroSlides from './hero/SLIDES.json'
import course from './cards/COURSE.data.json'
import socialIcons from './icon/SOCIAL.json'
import appIcons from './icon/NAV.json'

const components = {
    hero: {
        slide: heroSlides.hero.slide
    },
    scroller: {
        course: course
    },
    social: {
        icon: socialIcons.social.icon,
    },
    app: {
        icon: appIcons.app.icon
    }
}

export default components