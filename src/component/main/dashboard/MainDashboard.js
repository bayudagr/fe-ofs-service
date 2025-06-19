import { Empty, Row, Col, Skeleton } from "antd"
import { useTranslation } from "lib/hook/useTranslation"
import { useEffect, useState } from "react"

const ReminderTabContent = () => {
    const [isLoading, setIsLoading] = useState(true)

    const handleChangeLoading = () => {
        setIsLoading(false)
    }

    useEffect(() => {
        handleChangeLoading()
    }, [])

    return <>{isLoading ? <Skeleton active /> : <Empty />}</>
}

const UpcomingEventTabContent = () => {
    const [isLoading, setIsLoading] = useState(true)

    const handleChangeLoading = () => {
        setIsLoading(false)
    }

    useEffect(() => {
        handleChangeLoading()
    }, [])

    return <>{isLoading ? <Skeleton active /> : <Empty />}</>
}

const MainDashboard = () => {
    const [activeTab, setActiveTab] = useState("reminder")

    const getTabClassName = (key) => {
        const tabClassName =
            activeTab === key
                ? "main-tabs-tab main-tabs-tab-title title-grey main-tabs-tab-active"
                : "main-tabs-tab main-tabs-tab-title title-grey"

        return tabClassName
    }

    const handleChangeTab = (key) => {
        if (activeTab !== key) {
            setActiveTab(key)
        }
    }

    const contentTab = {
        reminder: <ReminderTabContent />,
        upcomingEvent: <UpcomingEventTabContent />,
    }

    return (
        <div className="main-dashboard">
            <Row className="main-tabs">
                <Col
                    key="reminder"
                    span={12}
                    className={getTabClassName("reminder")}
                    onClick={() => handleChangeTab("reminder")}
                >
                    {useTranslation("Reminder", "Reminder")}
                </Col>
                <Col
                    key="upcomingEvent"
                    span={12}
                    className={getTabClassName("upcomingEvent")}
                    onClick={() => handleChangeTab("upcomingEvent")}
                >
                    {useTranslation("UpcomingEvent", "Upcoming Event")}
                </Col>
            </Row>

            <Row className="main-tab-content">
                <Col span={24}>{contentTab[activeTab]}</Col>
            </Row>
        </div>
    )
}

export default MainDashboard
