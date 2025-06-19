import { useContext } from "react"
import { Button, Card, Tooltip } from "antd"
import Control from "lib/component/form/control"
import { MySpecimenContext } from "context/main/my-specimen"
import { CloseOutlined } from "@ant-design/icons"

const UpcomingEventCard = ({ value, remove }) => {
    const { name } = value
    const { eventType } = useContext(MySpecimenContext)
    return (
        <>
            <Card
                style={{
                    border: "2px solid #d3d3d3",
                    borderStyle: "dashed",
                    marginBottom: "20px",
                    background: "#fff5e6",
                }}
            >
                <Control
                    type="select"
                    name={[value?.name, "EVENT_TYPE"]}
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
                    name={[value?.name, "EVENT_DATE"]}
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
                    name={[value?.name, "NOTES"]}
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

                <Tooltip title="Delete" trigger={["click", "hover"]}>
                    <Button
                        type="primary"
                        icon={<CloseOutlined />}
                        onClick={() => remove(name)}
                        style={{
                            background: "var(--white) !important",
                            color: "var(--primary-color) !important",
                            aspectRatio: "1/1",
                            position: "absolute",
                            right: "-15px",
                            top: "-15px",
                        }}
                    />
                </Tooltip>
            </Card>
        </>
    )
}

export default UpcomingEventCard
