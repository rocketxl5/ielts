import components from './components/index.js'
import layout from './layout/index.js'
import pages from './pages/index.js'
import app from './COMMON.zh.json'

const global = {
    ...components,
    ...layout,
    ...pages,
    common: app.common
}

export default global;