import { useContext } from "react"
import { Form, Row, Col, Typography } from "antd"
import { CaresheetContext } from "context/main/caresheet"
import Control from "lib/component/form/control"
import { SettingOutlined } from "@ant-design/icons"

const CaresheetFormFilter = () => {
    const { form_caresheet_filter } = useContext(CaresheetContext)
    return (
        <Form form={form_caresheet_filter} layout="vertical">
            <Row gutter={16}>
                <Col xl={5} lg={8} md={12} sm={24} xs={24}>
                    <Control
                        type="select"
                        label="Specimen"
                        optionList={[
                            {
                                VALUE: "Arachnid",
                                LABEL: "Arachnid",
                            },
                            {
                                VALUE: "Serpentes",
                                LABEL: "Serpentes",
                            },
                        ]}
                    />
                </Col>
                <Col xl={5} lg={8} md={12} sm={24} xs={24}>
                    <Control
                        type="text"
                        label={
                            <Typography.Text>
                                Search <SettingOutlined />
                            </Typography.Text>
                        }
                        placeholder="Search"
                    />
                </Col>
            </Row>
        </Form>
    )
}

export default CaresheetFormFilter
