import hero from './hero/SLIDES.data.json'
import { courses, mocktests, teachers } from './cards/index.js'
import singinform from './forms/auth/SIGNIN.data.json'
import signup from './forms/auth/SIGNUP.data.json'
import socialIcons from './icon/SOCIAL.data.json'
import appIcons from './icon/NAV.data.json'
import forms from './forms/index.js'

const COMPONENTS = {
    app: {
        icon: appIcons.app.icon
    },
    courses: {
        cards: courses.cards
    },
    mocktests: {
        cards: mocktests.cards
    },
    teachers: {
        cards: teachers.cards
    },
    hero: {
        slides: hero.slides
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