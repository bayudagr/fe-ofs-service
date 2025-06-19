import React from "react"
import { createRoot } from "react-dom/client"
import { createMemoryHistory, createBrowserHistory } from "history"
import App from "./App"

// const history = createBrowserHistory()

const mount = (el, { onNavigate, defaultHistory, initialPath }) => {
    // if (onNavigate) {
    //     history.listen(onNavigate)
    // }

    // history.listen((location) => {
    //     if (window.ga) window.ga("send", "pageview", location.pathname)
    // })

    // ReactDOM.render(<App history={history} />, el);
    const root = createRoot(el)
    root.render(
        // <React.StrictMode>
        <App history={history} />
        // </React.StrictMode>
    )

    // return {
    //     onParentNavigate({ pathname: nextPathname }) {
    //         const { pathname } = history.location

    //         if (pathname !== nextPathname) {
    //             history.push(nextPathname)
    //         }
    //     },
    // }
}

/* Process Development in isolation */
if (process.env.NODE_ENV === "development") {
    const devRoot = document.querySelector("#_standardApp")

    if (devRoot) {
        // require('antd/dist/antd.css');
        mount(devRoot, { defaultHistory: createBrowserHistory() })
    }
}
/* End Process Development in isolation */

export { mount }
