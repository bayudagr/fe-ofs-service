import { Form, Button, Typography, Space, Alert } from "antd"
import CryptoJS from "crypto-js"
import { useHistory } from "react-router-dom"
import Control from "lib/component/form/control"
import ApplicationPath from "component/global/constant/ApplicationPath"
import { useState } from "react"
import { useCookies } from "lib/hook/useCookies"
import axios from "axios"

const Login = ({ setShowSignIn }) => {
    const [error, setError] = useState({ isError: false, errorMsg: "" })
    const [form_auth] = Form.useForm()
    const history = useHistory()
    const { BASE_PATH } = ApplicationPath
    const { createCookies } = useCookies()

    const fetchUser = async (u, ph) => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT_GO}v1/auth/login`,
                { u, ph }
            )
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const result = response.data.DATA || []

            if (result?.authorized) {
                createCookies({
                    isLoggedIn: true,
                    user: {
                        username: result?.username,
                        nickname: result?.nickname || result?.username,
                    },
                })
                history.push(BASE_PATH)
            } else {
                handleError("401")
            }
        } catch (err) {
            console.log(err)
            handleError("401")
        }
    }

    const handleSubmit = () => {
        const formData = { ...form_auth.getFieldsValue() }
        const { user_name, user_pwd } = formData

        //hash password before send
        const uname_base64 = user_name.toString(CryptoJS.enc.Base64)
        const upwd_base64 = user_pwd.toString(CryptoJS.enc.Base64)
        const secret = (uname_base64 + upwd_base64).toString(
            CryptoJS.enc.Base64
        )

        const hash = CryptoJS.HmacSHA256(upwd_base64, secret).toString(
            CryptoJS.enc.Hex
        )

        fetchUser(user_name, hash)
    }

    const handleError = (type) => {
        var objError = error
        var timeout = null
        switch (type) {
            case "401":
                objError = { isError: true, errorMsg: "Invalid Credential" }
                break

            default:
                objError = { isError: true, errorMsg: "Something Went Wrong" }
                break
        }

        setError(objError)

        clearTimeout(timeout)
        timeout = setTimeout(() => {
            setError({ isError: false, errorMsg: "" })
        }, 2000)
    }

    return (
        <div>
            <Form
                form={form_auth}
                name="frmLogin"
                className="form-auth"
                labelCol={{ span: 24 }}
                wrapperCol={{ span: 24 }}
                onFinish={() => handleSubmit()}
            >
                <Control
                    type="text"
                    label="User Name"
                    name="user_name"
                    formItemObj={{
                        rules: [
                            {
                                required: true,
                                message: "Please input your username!",
                            },
                        ],
                    }}
                />
                <Control
                    type="text"
                    label="Password"
                    name="user_pwd"
                    inputPassword={true}
                    formItemObj={{
                        rules: [
                            {
                                required: true,
                                message: "Please input your password!",
                            },
                        ],
                    }}
                    autoComplete="off"
                />
                <Control
                    type="checkbox"
                    name="remember_me"
                    listOptions={[{ LABEL: "Remember me" }]}
                    isSingleCheckbox={true}
                />

                {error?.isError && (
                    <Alert
                        message={error?.errorMsg || "Something Went Wrong"}
                        type="error"
                        closable
                        style={{ marginBottom: 16 }}
                    />
                )}

                <Form.Item label={null}>
                    <Button
                        type="primary"
                        style={{ width: "100%" }}
                        htmlType="submit"
                    >
                        Log in
                    </Button>
                </Form.Item>
            </Form>
            <Space
                align="center"
                style={{
                    width: "100%",
                    justifyContent: "center",
                    textAlign: "center",
                }}
            >
                <Typography.Text style={{ color: "var(--grey)" }}>
                    New on this platform?{" "}
                    <Typography.Link onClick={() => setShowSignIn(true)}>
                        Create an account
                    </Typography.Link>
                </Typography.Text>
            </Space>
        </div>
    )
}

export default Login
