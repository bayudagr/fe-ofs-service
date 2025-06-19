import { Layout, Button, Menu, Image, Divider, Typography, Grid } from "antd"
import {
    LeftOutlined,
    RightOutlined,
    HomeOutlined,
    SettingOutlined,
    EllipsisOutlined,
    BarsOutlined,
    MoreOutlined,
} from "@ant-design/icons"
import { useLocation, useHistory, Link } from "react-router-dom"
import ApplicationMenu from "component/global/constant/ApplicationMenu"
import { useTranslation } from "../../../lib/hook/useTranslation"
import logo from "assets/icon/logo.png"
import { useEffect, useState } from "react"

const { Sider } = Layout

const Sidebar = ({ sidebarCollapsed, setSidebarCollapsed }) => {
    const [activeMenu, setActiveMenu] = useState("ofs/home")

    const { xs } = Grid.useBreakpoint()
    const location = useLocation()
    const history = useHistory()
    const applicationMenu = ApplicationMenu()
    const label = {
        labelHome: useTranslation("Home", "Home"),
        labelSetting: useTranslation("Setting", "Setting"),
        labelMainMenu: sidebarCollapsed
            ? useTranslation("Main", "Main")
            : useTranslation("MainMenu", "Main Menu"),
        labelSettingMenu: sidebarCollapsed
            ? useTranslation("Config", "Config")
            : useTranslation("Configuration", "Configuration"),
    }

    const navigateTo = (path) => history.push(path)

    const styleXS = {
        position: "absolute",
        top: 0,
        bottom: 0,
        zIndex: 998,
    }

    const handleSetActiveMenu = (menu) => {
        setActiveMenu(menu)
    }

    useEffect(() => {
        const path = location.pathname
        const arrPath = path.split("/")

        if (arrPath?.length >= 3) {
            const arrSubmenu = arrPath[2].split(".")
            const menu = arrPath[1] + "/" + arrSubmenu[0]
            handleSetActiveMenu(menu)
        }
    }, [])

    return (
        <Sider
            id="app-sidebar"
            trigger={null}
            collapsible={true}
            collapsed={sidebarCollapsed}
            {...(xs && { collapsedWidth: 0, style: { ...styleXS } })}
        >
            {(!xs || (xs && !sidebarCollapsed)) && (
                <Button
                    icon={
                        sidebarCollapsed ? <BarsOutlined /> : <MoreOutlined />
                    }
                    className="sidebar-button-trigger"
                    onClick={() => {
                        setSidebarCollapsed((prevState) => !prevState)
                    }}
                />
            )}
            <div className="sidebar-logo">
                {/* <Image
                    alt="logo"
                    src={logo}
                    preview={false}
                    height={40}
                    width="auto"
                /> */}
                <EllipsisOutlined />
            </div>
            <div className="app-menu">
                <Menu
                    mode="inline"
                    // defaultSelectedKeys={["home"]}
                    // defaultOpenKeys={["home"]}
                    id="app-menu-wrapper"
                    className="menu-wrapper"
                    style={{ marginBottom: 2 }}
                >
                    <Typography.Text
                        className="sidebar-menu-heading"
                        {...(sidebarCollapsed && {
                            style: { textAlign: "center" },
                        })}
                    >
                        {label.labelMainMenu}
                    </Typography.Text>
                    <Menu.Item
                        key="home"
                        icon={<HomeOutlined />}
                        title="Home"
                        onClick={() => {
                            navigateTo("/ofs/home")
                            handleSetActiveMenu("ofs/home")
                            if (xs) {
                                setSidebarCollapsed(true)
                            }
                        }}
                        // className={
                        //     location.pathname === "/ofs/home"
                        //         ? "ant-menu-item-selected"
                        //         : ""
                        // }
                        {...(activeMenu == "ofs/home" && {
                            className: "ant-menu-item-selected",
                        })}
                    >
                        {label.labelHome}
                    </Menu.Item>
                    {applicationMenu?.map((menu) => (
                        <Menu.Item
                            key={menu?.key}
                            icon={menu?.icon}
                            title={menu?.title}
                            onClick={() => {
                                navigateTo(menu?.path)
                                handleSetActiveMenu("ofs/" + menu?.key)
                                if (xs) {
                                    setSidebarCollapsed(true)
                                }
                            }}
                            // className={
                            //     location.pathname === menu?.path
                            //         ? "ant-menu-item-selected"
                            //         : ""
                            // }
                            {...menu}
                            {...(activeMenu == "ofs/" + menu?.key && {
                                className: "ant-menu-item-selected",
                            })}
                        >
                            {menu?.title}
                        </Menu.Item>
                    ))}
                    <Divider
                        style={{ margin: "10px 0 5px 0", borderWidth: 2 }}
                    />
                    <Typography.Text
                        className="sidebar-menu-heading"
                        {...(sidebarCollapsed && {
                            style: { textAlign: "center" },
                        })}
                    >
                        {label.labelSettingMenu}
                    </Typography.Text>
                    <Menu.Item
                        key="setting"
                        icon={<SettingOutlined />}
                        title="Setting"
                        onClick={() => {
                            navigateTo("/ofs/setting")
                            handleSetActiveMenu("ofs/setting")
                            if (xs) {
                                setSidebarCollapsed(true)
                            }
                        }}
                        // className={
                        //     location.pathname === "/ofs/setting"
                        //         ? "ant-menu-item-selected"
                        //         : ""
                        // }
                        {...(activeMenu == "ofs/setting" && {
                            className: "ant-menu-item-selected",
                        })}
                    >
                        {label.labelSetting}
                    </Menu.Item>
                </Menu>
            </div>
        </Sider>
    )
}

export default Sidebar
