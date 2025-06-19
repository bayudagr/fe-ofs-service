import { Card, Typography, Row, Col, Divider } from "antd"
import styled from "styled-components"
import moment from "moment"
import { useState, useEffect, Fragment } from "react"
import { useTranslation } from "lib/hook/useTranslation"

const CardContentWrapper = styled.div`
    height: 400px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    row-gap: 10px;
`

const CardTitle = () => {
    return (
        <Typography.Text className="dashboard-title">
            {useTranslation("WeeklyCalendar", "Weekly Calendar")}
        </Typography.Text>
    )
}

const CalendarDashboard = () => {
    const [dateList, setDateList] = useState([])
    const dateNow = moment().format("YYYY-MM-DD")
    const dateTo = moment(dateNow).add(7, "days")

    const handleMappingDate = () => {
        for (
            var dt = moment(dateNow);
            dt.isSameOrBefore(dateTo);
            dt.add(1, "days")
        ) {
            const tempDate = {
                key: moment(dt).format("DDMMYYYY"),
                date: moment(dt),
            }

            setDateList((prevState) => [...prevState, ...[tempDate]])
        }
    }

    useEffect(() => {
        let ignore = false

        if (!ignore) {
            handleMappingDate()
        }

        return () => {
            ignore = true
        }
    }, [])

    return (
        <Card className="dashboard-card" title={<CardTitle />}>
            <CardContentWrapper>
                {dateList?.map(({ date, key }) => (
                    <Fragment key={key}>
                        <Row style={{ minHeight: 120, padding: "0 20px" }}>
                            <Col
                                span={4}
                                style={{
                                    fontSize: 30,
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                                className="text-primary"
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                    }}
                                >
                                    {moment(date).format("D")}
                                    <Typography.Text className="text-grey">
                                        {moment(date).format("ddd")}
                                    </Typography.Text>
                                </div>
                            </Col>
                            <Col span={20}></Col>
                        </Row>
                        <Divider style={{ margin: 0 }} />
                    </Fragment>
                ))}
            </CardContentWrapper>
        </Card>
    )
}

export default CalendarDashboard
