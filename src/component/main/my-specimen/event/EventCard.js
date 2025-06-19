import { useContext, useState } from "react"
import styled from "styled-components"
import { Card, Row, Col, Typography, Tooltip, Form, Popconfirm } from "antd"
import { EditOutlined, DeleteOutlined } from "@ant-design/icons"
import UpcomingEvent from "./UpcomingEvent"
import { MySpecimenContext } from "context/main/my-specimen"
import EventEditModal from "./EventEditModal"
import dayjs from "dayjs"

const CardComponent = styled.div`
    padding: 8px 16px;
    background-color: #fdfdfd;
    border-radius: 20px;
`

const EventCard = ({ valueProps, idx }) => {
    const { form_event, setDataEvent } = useContext(MySpecimenContext)
    const [isExpand, setIsExpand] = useState(false)
    const [isShowModal, setIsShowModal] = useState(false)

    const handleExpand = () => {
        setIsExpand((prevState) => !prevState)
    }

    const handleShowModal = () => {
        setIsShowModal(true)
    }

    const handleCloseModal = () => {
        setIsShowModal(false)
    }

    const handleSaveEvent = () => {
        // console.log(form_event.getFieldsValue())
    }

    const handleDeleteEvent = () => {
        const formData = { ...form_event.getFieldsValue() }
        formData?.EVENT.splice(idx, 1)

        form_event.setFieldsValue({ ["EVENT"]: formData?.EVENT })
        setDataEvent(formData)
    }

    return (
        <>
            <Card
                bodyStyle={{ padding: "0" }}
                style={{
                    border: "1px solid var(--primary-color)",
                    overflow: "hidden",
                }}
            >
                <CardComponent>
                    <Row style={{ justifyContent: "space-between" }}>
                        <Col style={{ textAlign: "left" }}>
                            <div
                                className="d-flex-column justify-between"
                                style={{ height: "100%" }}
                            >
                                <div>
                                    <div style={{ color: "var(--grey)" }}>
                                        {dayjs(valueProps?.EVENT_DATE).format(
                                            "DD/MM/YYYY"
                                        )}
                                    </div>
                                    <Typography.Text
                                        className="text-primary font-weight-600"
                                        style={{
                                            fontSize: "15px",
                                            cursor: "pointer",
                                        }}
                                        onClick={handleShowModal}
                                    >
                                        {valueProps?.EVENT_TYPE}
                                        <Tooltip title="Edit Event">
                                            <EditOutlined
                                                style={{
                                                    fontSize: "15px",
                                                    margin: "0 5px",
                                                }}
                                            />
                                        </Tooltip>
                                    </Typography.Text>
                                </div>
                                <Typography.Text
                                    style={{
                                        ...(valueProps?.UPCOMING_EVENT
                                            ?.length === 0
                                            ? { color: "var(--grey)" }
                                            : {
                                                  color: "var(--primary-color)",
                                                  cursor: "pointer",
                                              }),
                                    }}
                                    onClick={() => {
                                        if (
                                            valueProps?.UPCOMING_EVENT?.length >
                                            0
                                        )
                                            handleExpand()
                                    }}
                                >
                                    {`Upcoming event (${valueProps?.UPCOMING_EVENT?.length})`}
                                </Typography.Text>
                            </div>
                        </Col>
                        <Col>
                            <div
                                className="d-flex-column"
                                style={{
                                    justifyContent: "space-between",
                                    height: "100%",
                                }}
                            >
                                <Typography.Text
                                    className="text-grey"
                                    style={{
                                        fontStyle: "italic",
                                    }}
                                >
                                    {valueProps?.NOTES}
                                </Typography.Text>
                                <div
                                    className="d-flex-row justify-end"
                                    style={{ width: "100%", cursor: "pointer" }}
                                >
                                    <Popconfirm
                                        title="Are you sure to delete this data?"
                                        placement="topLeft"
                                        onConfirm={handleDeleteEvent}
                                        // onCancel={cancel}
                                        okText="Yes"
                                        cancelText="No"
                                    >
                                        <DeleteOutlined
                                            style={{ fontSize: "18px" }}
                                            className="text-danger"
                                        />
                                    </Popconfirm>
                                </div>
                            </div>
                        </Col>
                    </Row>
                    {isExpand && (
                        <Row style={{ margin: "20px 20px 0" }}>
                            <Col>
                                <UpcomingEvent
                                    items={valueProps?.UPCOMING_EVENT}
                                />
                            </Col>
                        </Row>
                    )}
                </CardComponent>
            </Card>
            <Form.Item
                hidden
                name={["EVENT", idx, "EVENT_TYPE"]}
                initialValue={valueProps?.EVENT_TYPE}
            />
            <Form.Item
                hidden
                name={["EVENT", idx, "EVENT_DATE"]}
                initialValue={dayjs(valueProps?.EVENT_DATE)}
            />
            <Form.Item
                hidden
                name={["EVENT", idx, "NOTES"]}
                initialValue={valueProps?.NOTES}
            />
            <Form.Item
                hidden
                name={["EVENT", idx, "UPCOMING_EVENT"]}
                initialValue={valueProps?.UPCOMING_EVENT}
            />
            <EventEditModal
                show={isShowModal}
                eventData={valueProps}
                handleCloseModal={handleCloseModal}
                handleSaveEvent={handleSaveEvent}
                idx={idx}
            />
        </>
    )
}

export default EventCard
