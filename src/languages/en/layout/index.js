import footer from './FOOTER.json'
import icons from './icons/index.js'
import authNav from './auth/NAV.json'
import publicNav from './public/NAV.json'


const LAYOUT = {
    nav: {
        menu: {
            public: publicNav.nav.menu.public,
            auth: authNav.nav.menu.auth
        }
    },
    footer,
    icons
}

export default LAYOUT