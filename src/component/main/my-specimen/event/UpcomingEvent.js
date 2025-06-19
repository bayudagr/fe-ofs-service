import { Timeline, Typography } from "antd"
import dayjs from "dayjs"

const UpcomingEvent = ({ items }) => {
    return (
        <>
            <Timeline>
                {items?.map((idx, i) => {
                    return (
                        <Timeline.Item key={i}>
                            <div
                                className="d-flex-column"
                                style={{ alignItems: "flex-start" }}
                            >
                                <Typography.Text className="text-grey">
                                    {dayjs(idx?.EVENT_DATE).format(
                                        "DD/MM/YYYY"
                                    )}
                                </Typography.Text>
                                <Typography.Text
                                    className="text-primary"
                                    style={{ fontWeight: "bold" }}
                                >
                                    {idx?.EVENT_TYPE}
                                </Typography.Text>
                                {idx?.NOTES.length > 0 && (
                                    <Typography.Text
                                        style={{
                                            color: "text-grey",
                                            fontStyle: "italic",
                                        }}
                                    >
                                        {idx?.NOTES}
                                    </Typography.Text>
                                )}
                            </div>
                        </Timeline.Item>
                    )
                })}
            </Timeline>
        </>
    )
}

export default UpcomingEvent
