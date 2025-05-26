import components from './components/index.js'
import layout from './layout/index.js'
import pages from './pages/index.js'
import common from './COMMON.en.json'

const resolvedCommon = {
    ...common,
    appCopyRight: common.appCopyRight.replace('{{year}}', new Date().getFullYear())
}

const global = {
    common: { ...resolvedCommon },
    ...components,
    ...layout,
    ...pages
}

export default global;