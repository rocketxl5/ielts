import heroSlides from './hero/SLIDES.data.json'
import course from './cards/COURSE.data.json'
import mocktest from './cards/MOCKTEST.data.json'
import teachers from './features/TEACHER.data.json'
import singinform from './forms/auth/SIGNIN.data.json'
import signup from './forms/auth/SIGNUP.data.json'
import socialIcons from './icon/SOCIAL.data.json'
import appIcons from './icon/NAV.data.json'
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