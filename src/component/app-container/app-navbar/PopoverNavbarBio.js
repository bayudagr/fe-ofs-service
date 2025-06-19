import styled from "styled-components"
import { useHistory } from "react-router-dom"
import { Menu } from "antd"
import { useCookies } from "lib/hook/useCookies"

const PopoverWrapper = styled.div`
    display: flex;
    min-width: 200px;
`

const PopoverNavbarBio = () => {
    const history = useHistory()
    const { destroyCookies } = useCookies()
    return (
        <PopoverWrapper>
            <Menu
                mode="inline"
                style={{ borderInlineEnd: "none" }}
                items={[
                    {
                        key: "profile",
                        title: "Profile",
                        label: "Profile",
                        style: { padding: 8 },
                    },
                    {
                        key: "logout",
                        title: "Logout",
                        label: "Logout",
                        style: { padding: 8 },
                        onClick: () => {
                            destroyCookies()
                            history.push("/auth")
                        },
                    },
                ]}
            />
        </PopoverWrapper>
    )
}

export default PopoverNavbarBio
