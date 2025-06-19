import { Row, Col, Form, Typography, Button } from "antd"
import styled from "styled-components"
import { useHistory } from "react-router-dom"
import { useCookies } from "lib/hook/useCookies"
import ApplicationPath from "component/global/constant/ApplicationPath"
import LogIn from "./LogIn"
import SignIn from "./SignIn"
import { useEffect, useState } from "react"

const FormAuthWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 32px;
    row-gap: 32px;
`

const { Text, Title } = Typography

const Auth = () => {
    const [showSignIn, setShowSignIn] = useState(false)
    const history = useHistory()
    const { cookies } = useCookies()
    const { BASE_PATH } = ApplicationPath

    useEffect(() => {
        if (cookies?.isLoggedIn) {
            history.push(BASE_PATH)
        }
    }, [])

    return (
        <>
            {!cookies?.isLoggedIn && (
                <Row style={{ height: "100vh", width: "100vw" }}>
                    <Col
                        xl={18}
                        lg={16}
                        md={0}
                        sm={0}
                        xs={0}
                        style={{ background: "var(--light-primary-color)" }}
                    ></Col>
                    <Col
                        xl={6}
                        lg={8}
                        md={24}
                        sm={24}
                        xs={24}
                        style={{
                            background: "var(--dark-primary-color)",
                            display: "flex",
                            alignItems: "center",
                        }}
                    >
                        <FormAuthWrapper>
                            <div>
                                <Text className="app-logo text-nowrap">
                                    Ofs
                                </Text>
                                <Title
                                    level={3}
                                    style={{ color: "var(--grey)" }}
                                >
                                    Welcome to Ofs!
                                </Title>
                                <Text style={{ color: "var(--grey)" }}>
                                    Please sign-in to your account and start to
                                    explore
                                </Text>
                            </div>
                            {!showSignIn ? (
                                <LogIn setShowSignIn={setShowSignIn} />
                            ) : (
                                <SignIn setShowSignIn={setShowSignIn} />
                            )}
                        </FormAuthWrapper>
                    </Col>
                </Row>
            )}
        </>
    )
}

export default Auth
