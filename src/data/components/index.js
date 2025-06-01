import heroSlides from './hero/SLIDES.json'
import course from './cards/COURSE.data.json'
import mocktest from './cards/MOCKTEST.data.json'
import socialIcons from './icon/SOCIAL.json'
import appIcons from './icon/NAV.json'

const components = {
    app: {
        icon: appIcons.app.icon
    },
    course,
    mocktest,
    hero: {
        slide: heroSlides.hero.slide
    },
    social: {
        icon: socialIcons.social.icon
    },
}

export default components