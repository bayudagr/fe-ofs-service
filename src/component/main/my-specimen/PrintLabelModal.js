import React, { useRef } from "react"
import { Button, Modal } from "antd"
import PrintLabel from "./PrintLabel"
import generatePDF from "react-to-pdf"

const PrintlabelModal = ({
    showModalLabel,
    setShowModalLabel,
    myspec_code,
}) => {
    const targetRef = useRef()
    const handleCancel = () => {
        setShowModalLabel(false)
    }

    return (
        <Modal
            title="Print Label"
            closable={{ "aria-label": "Custom Close Button" }}
            open={showModalLabel}
            onCancel={handleCancel}
            footer={
                <Button
                    type="primary"
                    onClick={() =>
                        generatePDF(targetRef, { filename: "Label.pdf" })
                    }
                >
                    Download
                </Button>
            }
            width={1000}
        >
            <div ref={targetRef}>
                <PrintLabel myspec_code={myspec_code} />
            </div>
        </Modal>
    )
}
export default PrintlabelModal
