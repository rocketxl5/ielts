import heroSlides from './hero/SLIDES.en.json'
import course from './cards/COURSE.en.json'
import mocktest from './cards/MOCKTEST.en.json'
import teachers from './features/TEACHER.en.json'
import singinform from './forms/auth/SIGNIN.en.json'
import signup from './forms/auth/SIGNUP.en.json'
import socialIcons from './icon/SOCIAL.en.json'
import appIcons from './icon/NAV.en.json'
import forms from './forms/index.js'

const COMPONENTS = {
    app: {
        icon: appIcons.app.icon
    },
    course,
    mocktest,
    feature: {
        teacher: teachers.feature.teacher
    },
    hero: {
        slide: heroSlides.hero.slide
    },
    social: {
        icon: socialIcons.social.icon
    },
    signin: {
        form: forms.auth.signin
    },
    signup: {
        form: forms.auth.signup
    },
    code: {
        form: forms.auth.code
    }
}

export default COMPONENTS