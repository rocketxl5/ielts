import footer from './FOOTER.json';
import authNav from './auth/NAV.json';
import publicNav from './public/NAV.json';

const LAYOUT = {
    nav: {
        menu: {
            public: publicNav.nav.menu.public,
            auth: authNav.nav.menu.auth
        },
        icon: {
            public: publicNav.nav.icon.public
        }
    },
    footer
};

export default LAYOUT;
