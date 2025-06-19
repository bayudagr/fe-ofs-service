import { createBrowserHistory } from "history"
import { AppProvider } from "lib/hook/useContext"
import LangContextProvider from "lib/context/LangContext"
import ConfigProvider from "lib/config/ConfigProvider"
import { App } from "antd"
import CookiesContextProvider from "./lib/context/CookiesContext"
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import { BrowserRouter as Router } from "react-router-dom"
import { Suspense, useEffect } from "react"
import Loading from "./lib/component/global/Loading"
import Routing from "./Routing"

// import style
import "./assets/style/less/App.less"

const history = createBrowserHistory()

const Standard = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
            },
        },
    })

    useEffect(() => {
        window?.dataLayer?.push({
            event: "pageview",
            page: {
                url: window.location.pathname,
            },
        })
    }, [window.location.pathname])

    history.listen((location) => {
        if (window.ga) window.ga("send", "pageview", location.pathname)
    })

    return (
        <AppProvider>
            <LangContextProvider>
                <ConfigProvider>
                    {/* <App> */}
                    <CookiesContextProvider>
                        <QueryClientProvider client={queryClient}>
                            <Router history={history}>
                                <Suspense fallback={<Loading />}>
                                    <Routing />
                                </Suspense>
                            </Router>
                        </QueryClientProvider>
                    </CookiesContextProvider>
                    {/* </App> */}
                </ConfigProvider>
            </LangContextProvider>
        </AppProvider>
    )
}

export default Standard
