import appFooter from './FOOTER.json';
import authNav from './auth/NAV.json';
import publicNav from './public/NAV.json';

const LAYOUT = {
    nav: {
        menu: {
            public: publicNav.menu.public,
            auth: authNav.menu.auth
        }
    },
    footer: {
        section: appFooter.footer.section
    }
};

export default LAYOUT;
