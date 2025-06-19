import { useContext } from "react"
import { Form, Row, Col } from "antd"
import { MySpecimenContext } from "context/main/my-specimen"
import Control from "lib/component/form/control"

const MySpecimenFormFilter = () => {
    const { form_filter, listSpecimen } = useContext(MySpecimenContext)
    return (
        <Form form={form_filter} layout="vertical">
            <Row gutter={16}>
                <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                    <Control
                        type="radio"
                        label="Status"
                        optionList={[
                            {
                                value: 1,
                                label: "Alive",
                            },
                            {
                                value: 0,
                                label: "Deceased",
                            },
                            {
                                value: 2,
                                label: "All",
                            },
                        ]}
                        buttonType={true}
                        block
                    />
                </Col>
                <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                    <Control
                        type="select"
                        label="Specimen"
                        optionList={listSpecimen}
                    />
                </Col>
                <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                    <Control type="text" label="Search" placeholder="Search" />
                </Col>
            </Row>
        </Form>
    )
}

export default MySpecimenFormFilter
