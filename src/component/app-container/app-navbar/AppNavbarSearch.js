import { Input, Row, Col, Button } from "antd"
import { useState } from "react"
import { SearchOutlined } from "@ant-design/icons"

const { Search } = Input

const AppNavbarSearch = () => {
    const [searchText, setSearchText] = useState("")

    const handleInputText = (val) => {
        setSearchText(val)
    }
    return (
        <Row className="navbar-search">
            <Search
                className="search-bar"
                placeholder="Search"
                allowClear
                onInput={(e) => handleInputText(e.target.value)}
                style={{ width: 500 }}
                defaultValue={searchText}
            />
        </Row>
    )
}

export default AppNavbarSearch
