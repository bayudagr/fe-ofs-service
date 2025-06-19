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
            Add Event
        </Typography.Text>
    )
}

const EventAddModal = ({ show, handleCloseModal, handleSaveEvent }) => {
    const { eventType, form_event, setDataEvent } =
        useContext(MySpecimenContext)

    const [form_add_event] = Form.useForm()

    const initialData = {
        EVENT_CODE: undefined,
        EVENT_TYPE: undefined,
        EVENT_DATE: undefined,
        NOTES: undefined,
        UPCOMING_EVENT: [],
    }

    const initialObj = {
        EVENT_TYPE: undefined,
        EVENT_DATE: undefined,
        NOTES: undefined,
    }

    const validateOther = () => {
        const formData = form_add_event.getFieldsValue()

        var isValid = true

        if (
            typeof formData.EVENT_TYPE == "undefined" ||
            formData.EVENT_TYPE == ""
        ) {
            isValid = false
        }
        if (
            typeof formData.EVENT_DATE == "undefined" ||
            formData.EVENT_DATE == ""
        ) {
            isValid = false
        }
        formData.UPCOMING_EVENT?.forEach((item) => {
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

    const handleSubmitForm = () => {
        const formData = { ...form_add_event.getFieldsValue() }
        const newData = {
            EVENT: form_event.getFieldsValue()?.EVENT
                ? [...form_event.getFieldsValue()?.EVENT]
                : [],
        }

        newData?.EVENT.push(formData)

        form_event.setFieldsValue({ ["EVENT"]: newData?.EVENT })
        setDataEvent(newData)
    }

    const resetForm = () => {
        handleCloseModal()
        form_add_event.resetFields()
    }

    return (
        <>
            <Modal
                title={<ModalTitle />}
                open={show}
                onOk={() => {
                    if (validateOther()) {
                        handleSubmitForm()
                        resetForm()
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
                    if (form_add_event.isFieldsTouched()) {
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
                <Form form={form_add_event} initialValues={initialData}>
                    <Control
                        type="select"
                        name={"EVENT_TYPE"}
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
                        name={"EVENT_DATE"}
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
                        name={"NOTES"}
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

                    <Form.List name={"UPCOMING_EVENT"}>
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
                </Form>
            </Modal>
        </>
    )
}

export default EventAddModal
