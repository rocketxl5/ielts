import heroSlides from './hero/SLIDES.json'
import course from './cards/COURSE.en.json'
import mocktest from './cards/MOCKTEST.en.json'
import socialIcons from './icon/SOCIAL.json'
import appIcons from './icon/NAV.json'
import forms from './forms/index.js'

const COMPONENTS = {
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
    ...forms
}

export default COMPONENTS