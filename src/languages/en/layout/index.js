import appFooter from './FOOTER.json';
import authMenu from './auth/AUTH_MENU.en.json';
import publicMenu from './public/PUBLIC_MENU.en.json';

const LAYOUT = {
    public: {
        menu: publicMenu.public.menu,
    },
    auth: {
        menu: authMenu.auth.menu
    },
    footer: {
        section: appFooter.footer.section
    }
};

export default LAYOUT;
