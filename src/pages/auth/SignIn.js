import { Form, Button, Typography, Space } from "antd"
import Control from "lib/component/form/control"

const SignIn = ({ setShowSignIn }) => {
    const [form_signin] = Form.useForm()

    const handleSubmit = () => {
        const formData = form_signin.getFieldsValue()

        console.log(formData)
    }

    return (
        <div>
            <Form
                form={form_signin}
                className="form-auth"
                labelCol={{ span: 24 }}
                wrapperCol={{ span: 24 }}
            >
                <Control type="text" label="User Name" name="user_name" />
                <Control
                    type="text"
                    label="Password"
                    name="user_pwd"
                    inputPassword={true}
                />
                <Control
                    type="text"
                    label="Confirm Password"
                    name="confirm_pwd"
                    inputPassword={true}
                />
                <Form.Item label={null}>
                    <Button
                        type="primary"
                        style={{ width: "100%", marginTop: 12 }}
                        htmlType="submit"
                    >
                        Create Account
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
                    Already has an account?{" "}
                    <Typography.Link onClick={() => setShowSignIn(false)}>
                        Log In
                    </Typography.Link>
                </Typography.Text>
            </Space>
        </div>
    )
}

export default SignIn
