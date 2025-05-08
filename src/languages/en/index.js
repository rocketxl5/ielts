import components from './components/index.js'
import layout from './layout/index.js'
import pages from './pages/index.js'

const global = {
    common: {
        app: {
            title: 'IELTS7 online',
            description: 'IELTS7 online',
            keywords: 'IELTS7 online',
            author: 'IELTS7 online',
            copyright: `Copyright \u00A9${new Date().getFullYear()} IELTS7 Taipei All rights reserved`,
        }
    },
    ...components,
    ...layout,
    ...pages,
}

export default global;