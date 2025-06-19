import { Row, Col } from "antd"
import MemoDashboard from "component/main/dashboard/MemoDashboard"
import MainDashboard from "component/main/dashboard/MainDashboard"
import CalendarDashboard from "component/main/dashboard/CalendarDashboard"

const Home = () => {
    return (
        <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} md={12} lg={7} xl={7}>
                <MemoDashboard />
            </Col>
            <Col xs={24} sm={24} md={12} lg={10} xl={10} align="center">
                <MainDashboard />
            </Col>
            <Col xs={24} sm={24} md={24} lg={7} xl={7}>
                <CalendarDashboard />
            </Col>
        </Row>
    )
}

export default Home
