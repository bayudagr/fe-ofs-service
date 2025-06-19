import { Typography, Avatar, Grid, Button, Popover } from "antd"
import { useCookies } from "lib/hook/useCookies"
import { CaretDownOutlined, MenuOutlined } from "@ant-design/icons"
import AppNavbarSearch from "./AppNavbarSearch"
import PopoverNavbarSearch from "./PopoverNavbarSearch"
import PopoverNavbarBio from "./PopoverNavbarBio"
import { useEffect } from "react"
import UserPhoto from "assets/icon/icon_noemployee.gif"

const AppNavbar = ({ sidebarCollapsed, setSidebarCollapsed }) => {
    const { md, xs, sm } = Grid.useBreakpoint()
    const { cookies } = useCookies()

    const SidebarButtonTrigger = () => {
        return (
            <Button
                icon={<MenuOutlined />}
                className="navbar-sidebar-button-trigger"
                onClick={() => {
                    setSidebarCollapsed((prevState) => !prevState)
                }}
            />
        )
    }

    useEffect(() => {
        console.log(cookies)
    }, [cookies])

    return (
        <div id="app-navbar" {...(!xs && { style: { paddingLeft: 10 } })}>
            <div className="navbar-logo">
                {xs && <SidebarButtonTrigger />}
                <Typography.Text className="app-logo text-nowrap">
                    {!md ? "Ofs" : "Ofs"}
                </Typography.Text>
                {!sm && <PopoverNavbarSearch />}
            </div>
            {sm && <AppNavbarSearch />}
            <Popover
                placement="bottomRight"
                trigger="click"
                arrow={false}
                content={<PopoverNavbarBio />}
            >
                <div className="navbar-bio">
                    <Avatar
                        alt={`OnlyFangs ${
                            cookies?.user?.nickname
                                ? cookies?.user?.nickname
                                : ""
                        }`}
                        src={cookies?.user?.photo || UserPhoto}
                        style={{
                            overflow: "hidden",
                            background: "#ccc",
                            minWidth: 32,
                        }}
                    />
                    {!xs && (
                        <>
                            <div className="navbar-bio-id">
                                <Typography.Text className="navbar-bio-name text-nowrap">
                                    {cookies?.user?.nickname}
                                </Typography.Text>
                                <Typography.Text className="navbar-bio-title text-nowrap">
                                    {cookies?.user?.username}
                                </Typography.Text>
                            </div>
                            <CaretDownOutlined className="symbol" />
                        </>
                    )}
                </div>
            </Popover>
        </div>
    )
}

export default AppNavbar
