import { notification, Typography } from "antd"
import { useTranslation } from "lib/hook/useTranslation"

/* documentation */
/** @see https://docs.google.com/presentation/d/1WZra2Obsa6cgJeCAnx2r58TDB1HVWVVCvNAsg7oHydY/edit#slide=id.g24d9a751e53_0_545 */

/**
 * @function ErrorMessage - Handling error message
 * @param {string} errorMessage - The error message value
 * @param {boolean} messageServerErrorCheck - Message server error check
 * @param {string} trace_id - The trace id value
 * @returns {string}
 */
const ErrorMessage = ({ errorMessage, messageServerErrorCheck, traceId }) => {
    const messageSendTraceID = useTranslation(
        "SendThisTraceIDToYourAdministrator",
        "Send this Trace ID to your administrator"
    )

    // To handle space and uppercase character keys
    const keyMessage = errorMessage
        ?.replace(/\b\w/g, (match) => match.toUpperCase())
        ?.replace(/[^a-zA-Z]/g, "")

    const warningMessageLang = useTranslation(keyMessage, errorMessage)

    // eslint-disable-next-line sonarjs/prefer-immediate-return
    const messageError = `${warningMessageLang}${
        messageServerErrorCheck
            ? `, ${messageSendTraceID}. Trace_id: ${traceId}`
            : ""
    }`

    return messageError
}

/**
 * @function SuccessDictionary - Handling success message dictionary
 * @returns {string}
 */
const ErrorDictionary = () => {
    return useTranslation("Error", "Error")
}

/**
 * @param {string} errRespon error message
 * @param {boolean} [shouldTranslate=true]  - To flag whether the message will be translated or not.
 * @returns {functition} message error
 */
export default function onErrorMessage(errRespon, shouldTranslate = true) {
    const errorMessage = errRespon?.response?.data?.ERRORS[0] || errRespon
    const trace_id = errRespon?.response?.data?.TRACE_ID
        ? errRespon?.response?.data?.TRACE_ID
        : "-"

    let messageError = errorMessage

    // for check server error or not
    const messageServerErrorCheck =
        typeof errorMessage === "string"
            ? errorMessage?.includes("Please contact your Administrator") ||
              errorMessage?.includes("Internal Server Error")
            : false

    if (shouldTranslate) {
        messageError = (
            <ErrorMessage
                errorMessage={errorMessage}
                messageServerErrorCheck={messageServerErrorCheck}
                traceId={trace_id}
            />
        )
    }

    const errorLang = <ErrorDictionary />

    return notification.error({
        message: <Typography.Text strong>{errorLang}</Typography.Text>,
        description: messageError,
        placement: "top",
        style: {
            background: "var(--ant-error-color-deprecated-bg)",
            border: "1px solid var(--ant-error-color-deprecated-border)",
            borderBottom: "3px solid var(--ant-error-color)",
        },
        duration: 0,
    })
}
