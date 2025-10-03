import { useState, useContext, useEffect } from "react"
import { useParams } from "react-router-dom"
import { Row, Col, Layout, Typography, Menu, Button } from "antd"
import HeaderFilter from "component/global/layout/HeaderFilter"
import FormLayout from "component/global/layout/FormLayout"
import { useTranslation } from "lib/hook/useTranslation"
import MySpecimenGeneralInfoForm from "component/main/my-specimen/general-info"
import MySpecimenEventForm from "component/main/my-specimen/event"
import EventAddModal from "component/main/my-specimen/event/EventAddModal"
import { MySpecimenContext } from "context/main/my-specimen"
import { FileOutlined } from "@ant-design/icons"
import PrintlabelModal from "component/main/my-specimen/PrintLabelModal"
import MySpecimenDataForm from "component/main/my-specimen/data/MySpecimenDataForm"

const MySpecimenList = () => {
    const [activeTab, setActiveTab] = useState("general-info")
    const [showModal, setShowModal] = useState(false)
    const [showModalLabel, setShowModalLabel] = useState(false)

    const { fetchDataMapping, handleActionSubmit, exportPdf } =
        useContext(MySpecimenContext)
    const { sp_code } = useParams()

    const handleShowModal = () => {
        setShowModal(true)
    }

    const handleCloseModal = () => {
        setShowModal(false)
    }

    const handleAddEvent = () => {
        // console.log(form_event.getFieldsValue())
    }

    const label = {
        labelGeneralInfo: useTranslation("GeneralInfo", "General Info"),
        labelData: useTranslation("Data", "Data"),
        labelEvent: useTranslation("Event", "Event"),
    }
    const menuKeys = [
        {
            label: label.labelGeneralInfo,
            key: "general-info",
            content: (
                <div
                    {...(activeTab !== "general-info"
                        ? { className: "d-none" }
                        : {})}
                >
                    <MySpecimenGeneralInfoForm />
                </div>
            ),
        },
        {
            label: label.labelData,
            key: "data",
            content: (
                <div {...(activeTab !== "data" ? { className: "d-none" } : {})}>
                    <MySpecimenDataForm />
                </div>
            ),
        },
        {
            label: label.labelEvent,
            key: "event",
            content: (
                <div
                    {...(activeTab !== "event" ? { className: "d-none" } : {})}
                >
                    <MySpecimenEventForm />
                    <EventAddModal
                        show={showModal}
                        handleCloseModal={handleCloseModal}
                        handleSaveEvent={handleAddEvent}
                    />
                </div>
            ),
        },
    ]

    const menuList = menuKeys.map(({ key, label }) => {
        return {
            key: key,
            title: label,
            className: "form-menu-tab-item",
            label: label,
            onClick: () => handleChangeTab(key),
        }
    })

    const menuContent = menuKeys.reduce((prev, curr) => {
        prev[curr.key] = curr.content
        return prev
    }, {})

    const handleChangeTab = (key) => {
        if (activeTab !== key) {
            setActiveTab(key)
        }
    }

    useEffect(() => {
        fetchDataMapping(sp_code)
    }, [])

    return (
        <FormLayout onClickSubmit={() => handleActionSubmit()} formType="edit">
            <HeaderFilter
                backUrl="/ofs/my-specimen"
                additionalButton={
                    <Button
                        type="primary"
                        icon={<FileOutlined />}
                        onClick={() => setShowModalLabel(true)}
                    >
                        Label
                    </Button>
                }
                {...(activeTab === "event" && {
                    addButton: true,
                    onClickAdd: () => handleShowModal(),
                })}
            />
            <Layout.Content className="App-ContentWrapper">
                <Row gutter={16} style={{ height: "100%" }}>
                    <Col
                        xs={24}
                        sm={24}
                        md={6}
                        lg={6}
                        xl={6}
                        className="form-menu-tab"
                    >
                        <Menu
                            mode="inline"
                            defaultSelectedKeys={["general-info"]}
                            style={{ height: "100%" }}
                            items={menuList}
                        />
                    </Col>
                    <Col xs={24} sm={24} md={18} lg={18} xl={18}>
                        {menuKeys?.map((menu) => menu?.content)}
                        {/* {menuContent[activeTab]} */}
                    </Col>
                </Row>

                <PrintlabelModal
                    showModalLabel={showModalLabel}
                    setShowModalLabel={setShowModalLabel}
                    myspec_code={sp_code}
                />
            </Layout.Content>
        </FormLayout>
    )
}

export default MySpecimenList
