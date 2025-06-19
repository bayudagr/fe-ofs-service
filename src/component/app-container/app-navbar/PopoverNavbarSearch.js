import { Popover, Button } from "antd"
import { SearchOutlined } from "@ant-design/icons"

const PopoverNavbarSearch = () => {
    return (
        <Popover trigger="click">
            <Button
                className="navbar-search-button"
                icon={<SearchOutlined />}
            />
        </Popover>
    )
}

export default PopoverNavbarSearch
