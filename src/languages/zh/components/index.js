import heroSlides from './hero/SLIDES.zh.json'
import course from './cards/COURSE.zh.json'
import mocktest from './cards/MOCKTEST.zh.json'
import teachers from './features/TEACHER.zh.json'
import singinform from './forms/auth/SIGNIN.zh.json'
import signup from './forms/auth/SIGNUP.zh.json'
import socialIcons from './icon/SOCIAL.zh.json'
import appIcons from './icon/NAV.zh.json'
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