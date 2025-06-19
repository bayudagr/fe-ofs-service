import React, { useEffect, useState } from "react"
import { Typography, Card, Row, Col, Tooltip, Space, Skeleton } from "antd"
import styled from "styled-components"
import { useHistory } from "react-router-dom"
import Arachnid from "assets/icon/animal/arachnid.png"
import { ManOutlined, WomanOutlined, QuestionOutlined } from "@ant-design/icons"
import ReptilePlaceholder from "assets/images/ReptilePlaceholder.jpg"
import ApplicationPath from "component/global/constant/ApplicationPath"

const { Text } = Typography

const CardComponent = styled.div`
    height: 185px;
    padding: 16px;
    border: 1px solid #f0f0f0;
    background-color: #fff;
`

const MySpecimenCard = ({ valueProps }) => {
    const history = useHistory()
    const { PATH_TO_MYSPECIMEN_EDIT } = ApplicationPath

    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        setIsLoading(false)
    }, [])
    return (
        <>
            {isLoading ? (
                <Skeleton active />
            ) : (
                <Card
                    bodyStyle={{ padding: "0", cursor: "pointer" }}
                    cover={
                        <img
                            style={{
                                height: 118,
                                objectFit: "cover",
                            }}
                            alt={valueProps?.ScientificName}
                            src={
                                valueProps?.Thumbnail !== ""
                                    ? `${process.env.REACT_APP_ENDPOINT_LIB}/${valueProps?.Thumbnail}` ||
                                      ReptilePlaceholder
                                    : ReptilePlaceholder
                            }
                        />
                    }
                    onClick={() =>
                        history.push(
                            `${PATH_TO_MYSPECIMEN_EDIT}/${valueProps?.MySpecCode}`
                        )
                    }
                >
                    <CardComponent>
                        <Row style={{ height: "45px" }} gutter={8}>
                            <Col style={{ paddingBottom: "9px" }} span={19}>
                                <Row gutter={[8, 8]}>
                                    <Col>
                                        <img
                                            alt="test"
                                            src={Arachnid}
                                            style={{
                                                width: 30,
                                                height: 30,
                                                backgroundColor:
                                                    "rgb(225, 235, 253)",
                                                padding: 5,
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </Col>
                        </Row>

                        <div>
                            <div
                                className="d-flex-column"
                                style={{
                                    color: "rgba(0, 0, 0, 0.45)",
                                    alignItems: "start",
                                }}
                            >
                                <Text
                                    className="font-weight-500 text-grey"
                                    ellipsis={{
                                        rows: 1,
                                        tooltip: valueProps?.Entity,
                                    }}
                                >
                                    {valueProps?.Entity}
                                </Text>
                                <Text
                                    className="text-primary font-weight-700 text-md"
                                    ellipsis={{
                                        rows: 1,
                                        tooltip: valueProps?.ScientificName,
                                    }}
                                >
                                    {valueProps?.ScientificName}
                                </Text>
                                <Text
                                    className="font-weight-500 text-grey"
                                    ellipsis={{
                                        rows: 1,
                                        tooltip: valueProps?.CommonName,
                                    }}
                                >
                                    {valueProps?.CommonName}
                                </Text>
                            </div>

                            <div className="d-flex justify-end margin-top-16 gap-md">
                                <Space align="center">
                                    {valueProps?.Gender === 0 ? (
                                        <Tooltip title="Female">
                                            <WomanOutlined className="female-gender-color" />
                                        </Tooltip>
                                    ) : valueProps?.Gender === 1 ? (
                                        <Tooltip title="Male">
                                            <ManOutlined className="male-gender-color" />
                                        </Tooltip>
                                    ) : (
                                        <Tooltip title="Unsex">
                                            <QuestionOutlined className="warning-color" />
                                        </Tooltip>
                                    )}
                                </Space>
                            </div>
                        </div>
                    </CardComponent>
                </Card>
            )}
        </>
    )
}

export default MySpecimenCard
