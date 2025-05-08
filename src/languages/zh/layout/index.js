import footer from './FOOTER.json'
import icons from './icons/index.js'
import authMenu from './auth/MENU.json'
import publicMenu from './public/MENU.json'


const LAYOUT = {
    nav: {
        menu: {
            public: publicMenu.nav.menu.public,
            auth: authMenu.nav.menu.auth
        }
    },
    footer,
    icons
}

export default LAYOUT