import FormLayout from "component/global/layout/FormLayout"
import HeaderFilter from "component/global/layout/HeaderFilter"
import { Layout, Row, Col } from "antd"
import MySpecimenGeneralInfoForm from "component/main/my-specimen/general-info/MySpecimenGeneralInfoForm"
import { useState } from "react"

const MySpecimenAdd = () => {
    return (
        <FormLayout>
            <HeaderFilter backUrl="/ofs/my-specimen" />
            <Layout.Content className="App-ContentWrapper">
                <Row gutter={16} style={{ height: "100%" }}>
                    <Col span={24}>
                        <MySpecimenGeneralInfoForm type="add" />
                    </Col>
                </Row>
            </Layout.Content>
        </FormLayout>
    )
}

export default MySpecimenAdd
