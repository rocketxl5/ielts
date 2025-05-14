import appFooter from './FOOTER.json';
import appIcons from './ICONS.json';
import authNav from './auth/NAV.json';
import publicNav from './public/NAV.json';

console.log(appIcons);


const LAYOUT = {
    nav: {
        menu: {
            public: publicNav.menu.public,
            auth: authNav.menu.auth
        },
        icon: {
            public: appIcons.nav.icon.public,
            auth: appIcons.nav.icon.auth
        }
    },
    footer: {
        section: appFooter.footer.section
    },
    social: {
        icon: appIcons.social.icon
    }
};

export default LAYOUT;
