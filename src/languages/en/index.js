import components from './components/index.js'
import entities from './components/entities/index.js'
import layout from './layout/index.js'
import pages from './pages/index.js'

const global = {
    common: {
        appTitle: 'IELTS7 online',
        appDescription: 'IELTS7 online',
        appKeywords: 'IELTS7 online',
        appAuthor: 'IELTS7 online',
        appCopyRight: `Copyright \u00A9${new Date().getFullYear()} IELTS7 Taipei All rights reserved`,
    },
    ...components,
    ...entities,
    ...layout,
    ...pages,
}

export default global;