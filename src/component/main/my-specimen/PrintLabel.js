import { Typography, Row, Col, Space } from "antd"
import styled from "styled-components"
import { ManOutlined, WomanOutlined, QuestionOutlined } from "@ant-design/icons"

const LabelWrapper = styled.div`
    border: 2px solid var(--grey);
    display: flex;
    border-radius: 10px;
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
        url("${process.env
            .REACT_APP_ENDPOINT_LIB}/assets/images/jungle_background.jpg");
    color: #fff;
    padding: 20px;
`

const PrintLabel = ({ myspec_code }) => {
    return (
        <LabelWrapper>
            <Row style={{ flexDirection: "row", flexWrap: "nowrap" }}>
                <Col span={12}>
                    <Space direction="vertical">
                        <Typography.Text
                            style={{
                                color: "#FFDB58",
                                fontSize: "16pt",
                                fontWeight: 700,
                            }}
                        >
                            Antiles Pink Toe Tarantula
                        </Typography.Text>
                        <Typography.Text
                            style={{
                                color: "#fff",
                                fontStyle: "italic",
                                fontSize: "14pt",
                            }}
                        >
                            Caribena Versicolor
                        </Typography.Text>
                        <table>
                            <tr>
                                <td style={{ verticalAlign: "top" }}>
                                    Lifespan
                                </td>
                                <td style={{ verticalAlign: "top" }}>:</td>
                                <td>
                                    12 Years{" "}
                                    <WomanOutlined className="female-gender-color" />{" "}
                                    / 3-4 Years{" "}
                                    <ManOutlined className="male-gender-color" />
                                </td>
                            </tr>
                            <tr>
                                <td style={{ verticalAlign: "top" }}>Size</td>
                                <td style={{ verticalAlign: "top" }}>:</td>
                                <td>Up to 15cm (Legspan)</td>
                            </tr>
                            <tr>
                                <td style={{ verticalAlign: "top" }}>Type</td>
                                <td style={{ verticalAlign: "top" }}>:</td>
                                <td>Arboreal</td>
                            </tr>
                            <tr>
                                <td style={{ verticalAlign: "top" }}>Venom</td>
                                <td style={{ verticalAlign: "top" }}>:</td>
                                <td>Yes (Mild)</td>
                            </tr>
                            <tr>
                                <td style={{ verticalAlign: "top" }}>Origin</td>
                                <td style={{ verticalAlign: "top" }}>:</td>
                                <td>Caribena</td>
                            </tr>
                        </table>
                    </Space>
                </Col>
                <Col span={12}>
                    <Space direction="vertical" style={{ textAlign: "right" }}>
                        <Typography.Text style={{ color: "#fff" }}>
                            Antilles pinktoe tarantulas are arboreal
                            (tree-dwelling). They spin elaborate funnel webs in
                            which they spend most of their time.
                        </Typography.Text>
                        <img
                            alt="test"
                            src={`${process.env.REACT_APP_ENDPOINT_LIB}/specimen/caribena-versicolor.jpg`}
                            style={{
                                height: 200,
                                backgroundColor: "rgb(225, 235, 253)",
                                padding: 5,
                                objectFit: "cover",
                            }}
                        />
                    </Space>
                </Col>
            </Row>
        </LabelWrapper>
    )
}

export default PrintLabel
