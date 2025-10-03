import { useContext, useEffect, useWatch } from "react"
import { Form, Row, Col } from "antd"
import { MySpecimenContext } from "context/main/my-specimen"
import Control from "lib/component/form/control"
import { debounce } from "lib/helper/debounce"

const MySpecimenFormFilter = () => {
    const { form_filter, listSpecimen, stateFilter, setIsReFetch } =
        useContext(MySpecimenContext)

    const handleDebounceEffect = debounce(() => {
        setIsReFetch(true)
    }, 300)

    useEffect(() => {
        form_filter.setFieldsValue(stateFilter)
    }, [])

    return (
        <Form form={form_filter} layout="vertical">
            <Row gutter={16}>
                <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                    <Control
                        type="radio"
                        label="Status"
                        name="STATUS"
                        optionList={[
                            {
                                value: 0,
                                label: "Alive",
                            },
                            {
                                value: 1,
                                label: "Deceased",
                            },
                            {
                                value: 2,
                                label: "All",
                            },
                        ]}
                        onChange={() => setIsReFetch(true)}
                        buttonType={true}
                        block
                    />
                </Col>
                <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                    <Control
                        type="select"
                        label="Specimen"
                        name="SPECIMEN"
                        onChange={() => setIsReFetch(true)}
                        optionList={listSpecimen}
                    />
                </Col>
                <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                    <Control
                        type="text"
                        label="Search"
                        name="NAME"
                        onChange={(val) => {
                            handleDebounceEffect()
                        }}
                        placeholder="Search"
                    />
                </Col>
            </Row>
        </Form>
    )
}

export default MySpecimenFormFilter
