import { useContext, useState, useEffect } from "react"
import { Typography, Form, Row, Col, Empty } from "antd"
import { MySpecimenContext } from "context/main/my-specimen"
import EventCard from "./EventCard"
import styled from "styled-components"

const EmptyWrapper = styled.div`
    width: 100%;
`

const MySpecimenEventForm = () => {
    const { form_event, dataEvent } = useContext(MySpecimenContext)
    const [isEmpty, setIsEmpty] = useState(true)

    useEffect(() => {
        const tmp = form_event.getFieldValue("EVENT")

        if (dataEvent?.length > 0 || tmp?.length > 0) {
            setIsEmpty(false)
        }
    }, [form_event.getFieldValue("EVENT")])

    return (
        <>
            <div style={{ marginBottom: 32 }}>
                <Typography.Text className="text-grey font-weight-600">
                    Event
                </Typography.Text>
            </div>
            <Form form={form_event}>
                <div className="card-list" id="scrollableDiv">
                    <Row gutter={[8, 8]}>
                        {!isEmpty ? (
                            dataEvent?.EVENT?.map((value, i) => (
                                <Col
                                    key={i}
                                    xs={24}
                                    sm={24}
                                    md={24}
                                    lg={24}
                                    xl={24}
                                >
                                    <EventCard valueProps={value} idx={i} />
                                </Col>
                            ))
                        ) : (
                            <EmptyWrapper>
                                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                            </EmptyWrapper>
                        )}
                    </Row>
                </div>
            </Form>
        </>
    )
}

export default MySpecimenEventForm
