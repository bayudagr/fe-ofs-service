import { Layout, Grid } from "antd"
import AppNavbar from "./app-navbar/AppNavbar"
import Sidebar from "./app-sidebar/Sidebar"
import { useEffect, useState } from "react"

const { Content, Header } = Layout

const AppContainer = ({ children }) => {
    const { xs } = Grid.useBreakpoint()
    const [sidebarCollapsed, setSidebarCollapsed] = useState(true)

    const handleXS = () => {
        setSidebarCollapsed(true)
    }

    useEffect(() => {
        let ignore = false

        if (!ignore) {
            if (xs) {
                handleXS()
            }
        }

        return () => {
            ignore = true
        }
    }, [xs])

    return (
        <Layout id="base-app" trigger={null} collapsible collapsed={true}>
            <Sidebar
                sidebarCollapsed={sidebarCollapsed}
                setSidebarCollapsed={setSidebarCollapsed}
            />
            <Layout id="container-app">
                <Header id="header-app">
                    <AppNavbar
                        sidebarCollapsed={sidebarCollapsed}
                        setSidebarCollapsed={setSidebarCollapsed}
                    />
                </Header>
                <Content style={{ overflowY: "auto" }}>
                    <div id="content-wrapper">{children}</div>
                </Content>
            </Layout>
        </Layout>
    )
}

export default AppContainer
