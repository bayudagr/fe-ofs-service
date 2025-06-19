import AppRoutes from "./component/global/route"
import ApplicationPath from "./component/global/constant/ApplicationPath"
import { Switch, Route } from "react-router-dom"
import AppRoute from "./lib/routing/index"
import AppContainer from "./component/app-container/AppContainer"
import { Suspense, lazy } from "react"
import Loading from "./lib/component/global/Loading"
import { useCookies } from "./lib/hook/useCookies"

const Auth = lazy(() => import("pages/auth"))
const Error404 = lazy(() => import("lib/component/global/Error404"))
const DefaultRouteHandler = lazy(() =>
    import("lib/component/global/DefaultRouteHandler")
)

const Routing = () => {
    const { AUTH_PATH, BASE_PATH } = ApplicationPath
    const appRouteList = [...AppRoutes]
    const { cookies } = useCookies()
    return (
        <Switch>
            <Route exact path={AUTH_PATH} component={Auth} />
            {cookies?.isLoggedIn && (
                <Route
                    path={BASE_PATH}
                    component={() => (
                        <AppContainer>
                            <Suspense fallback={<Loading />}>
                                <Switch>
                                    {appRouteList?.map((route) => (
                                        <AppRoute
                                            // exact
                                            key={route?.path}
                                            {...route}
                                        />
                                    ))}
                                    <Route component={Error404} />
                                </Switch>
                            </Suspense>
                        </AppContainer>
                    )}
                />
            )}
            <Route component={DefaultRouteHandler} />
        </Switch>
    )
}

export default Routing
