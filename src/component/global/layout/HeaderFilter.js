import { Row, Col, Button, Space, Grid } from "antd"
import { LeftOutlined, PlusOutlined } from "@ant-design/icons"
import AppBreadcrumb from "component/app-container/app-breadcrumb/AppBreadcrumb"
import { useLocation, useHistory } from "react-router-dom"
import ApplicationPath from "../constant/ApplicationPath"

const HeaderFilter = ({
    children,
    backUrl,
    addButton = false,
    onClickAdd,
    additionalButton,
}) => {
    const history = useHistory()
    const { pathname } = useLocation()
    const { xs } = Grid.useBreakpoint()
    const pathList = pathname.split(/[/,.]/).filter((el) => el !== "")
    const { BASE_PATH } = ApplicationPath
    const isMainMenu =
        pathList[0] === BASE_PATH.replace("/", "") && pathList?.length === 2

    const spaceSize = !xs ? "middle" : "small"
    return (
        <div className="header-filter-wrapper">
            <Row
                gutter={16}
                className="header-filter-head justify-between"
                style={
                    children
                        ? { borderRadius: "16px 16px 0 0" }
                        : { borderRadius: 16 }
                }
            >
                <Col className="d-flex align-items-center">
                    <Space size={spaceSize}>
                        {!isMainMenu && (
                            <Button
                                className="header-filter-back-btn"
                                icon={<LeftOutlined />}
                                onClick={() => history.push(backUrl)}
                            />
                        )}
                        {!xs && <AppBreadcrumb />}
                    </Space>
                </Col>
                <Col className="header-btn-group">
                    <Space size={spaceSize}>
                        {additionalButton && additionalButton}
                        {addButton && (
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={onClickAdd}
                            >
                                Add
                            </Button>
                        )}
                    </Space>
                </Col>
            </Row>
            {children && (
                <Row className="header-filter-body">
                    <Col span={24}>{children}</Col>
                </Row>
            )}
        </div>
    )
}

export default HeaderFilter
