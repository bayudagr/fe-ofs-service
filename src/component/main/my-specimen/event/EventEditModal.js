import { Modal, Divider, Typography, Form } from "antd"
import Control from "lib/component/form/control"
import { useContext, useEffect, useState } from "react"
import { MySpecimenContext } from "context/main/my-specimen"
import styled from "styled-components"
import { PlusOutlined } from "@ant-design/icons"
import UpcomingEventCard from "./UpcomingEventCard"
import { ShowNotif, ShowConfirm } from "helper/utilities"

const DivOutline = styled.div`
    border: 2px solid #d3d3d3;
    color: #808080;
    border-radius: 15px;
    border-style: dashed;
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 30px 0;
    cursor: pointer;
`

const ModalTitle = () => {
    return (
        <Typography.Text
            style={{ fontSize: "18px", fontWeight: "bold" }}
            className="info-color"
        >
            Edit Event
        </Typography.Text>
    )
}

const EventEditModal = ({
    show,
    eventData,
    handleCloseModal,
    handleSaveEvent,
    idx,
}) => {
    const { eventType, form_event } = useContext(MySpecimenContext)
    const [oldData, setOldData] = useState({})

    const initialObj = {
        EVENT_TYPE: undefined,
        EVENT_DATE: undefined,
        NOTES: undefined,
    }

    const validateOther = () => {
        const formData = form_event.getFieldsValue()
        const thisData = formData?.EVENT?.[idx]

        var isValid = true

        if (
            typeof thisData.EVENT_TYPE == "undefined" ||
            thisData.EVENT_TYPE == ""
        ) {
            isValid = false
        }
        if (
            typeof thisData.EVENT_DATE == "undefined" ||
            thisData.EVENT_DATE == ""
        ) {
            isValid = false
        }
        thisData.UPCOMING_EVENT?.forEach((item) => {
            if (
                typeof item.EVENT_TYPE == "undefined" ||
                item.EVENT_TYPE == ""
            ) {
                isValid = false
            }
            if (
                typeof item.EVENT_DATE == "undefined" ||
                item.EVENT_DATE == ""
            ) {
                isValid = false
            }
        })

        return isValid
    }

    const resetForm = () => {
        handleCloseModal()
        form_event.setFieldsValue({ ["EVENT"]: oldData.EVENT })
    }

    useEffect(() => {
        if (show) {
            const formData = { ...form_event.getFieldsValue() }
            setOldData(formData)
        }
    }, [show])

    return (
        <>
            <Modal
                title={<ModalTitle />}
                open={show}
                onOk={() => {
                    if (validateOther()) {
                        handleCloseModal()
                        handleSaveEvent()
                    } else {
                        ShowNotif({
                            visible: true,
                            type: "error",
                            title: "Failed",
                            subtitle: "Please input all fields",
                        })
                    }
                }}
                onCancel={() => {
                    console.log(form_event.isFieldTouched(["EVENT", idx]))
                    if (form_event.isFieldTouched(["EVENT", idx])) {
                        ShowConfirm({
                            message:
                                "Leaving this page will delete all your changes. Leave this page?",
                            onOk: resetForm,
                        })
                    } else {
                        handleCloseModal()
                    }
                }}
                afterClose={handleCloseModal}
                okText="Submit"
                cancelText="Cancel"
                width={800}
                maskClosable={false}
            >
                <Control
                    type="select"
                    name={["EVENT", idx, "EVENT_TYPE"]}
                    label="Event Type"
                    optionList={eventType}
                    formItemObj={{
                        labelCol: {
                            span: 6,
                        },
                        wrapperCol: {
                            span: 18,
                        },
                    }}
                />
                <Control
                    type="date"
                    name={["EVENT", idx, "EVENT_DATE"]}
                    label="Event Date"
                    formItemObj={{
                        labelCol: {
                            span: 6,
                        },
                        wrapperCol: {
                            span: 18,
                        },
                    }}
                />
                <Control
                    type="textarea"
                    name={["EVENT", idx, "NOTES"]}
                    label="Notes"
                    rows={4}
                    formItemObj={{
                        labelCol: {
                            span: 6,
                        },
                        wrapperCol: {
                            span: 18,
                        },
                    }}
                />

                <Divider orientation="left">
                    <Typography.Text
                        className="info-color"
                        style={{ fontWeight: "bold" }}
                    >
                        Upcoming Event
                    </Typography.Text>
                </Divider>

                <Form.List name={["EVENT", idx, "UPCOMING_EVENT"]}>
                    {(fields_child, { add, remove }) => (
                        <>
                            {fields_child?.map((fields_child_obj, idx) => (
                                <UpcomingEventCard
                                    key={idx}
                                    value={fields_child_obj}
                                    remove={remove}
                                />
                            ))}
                            <DivOutline
                                onClick={() => {
                                    add(initialObj)
                                }}
                            >
                                <PlusOutlined />
                            </DivOutline>
                        </>
                    )}
                </Form.List>
            </Modal>
        </>
    )
}

export default EventEditModal
