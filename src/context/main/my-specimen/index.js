import { useHistory } from "react-router-dom"
import ApplicationPath from "component/global/constant/ApplicationPath"
import React, { useEffect, useState } from "react"
// import Control from "../../lib/components/form/control";
import { Form } from "antd"
import axios from "axios"
import dayjs from "dayjs"
import { ShowNotif } from "helper/utilities"

export const MySpecimenContext = React.createContext({})

export const MySpecimenContextProvider = ({ children }) => {
    const history = useHistory()
    const { PATH_TO_MYSPECIMEN } = ApplicationPath
    const initialStateFilter = {
        STATUS: 0,
        SPECIMEN: undefined,
        NAME: undefined,
    }
    const [form_filter] = Form.useForm()
    const [form_general_info] = Form.useForm()
    const [form_event] = Form.useForm()
    const [form_filter_event] = Form.useForm()
    const [form_data] = Form.useForm()

    const [stateFilter, setStateFilter] = useState(initialStateFilter)
    const [listSpecimen, setListSpecimen] = useState([])
    const [initialState, setInitialState] = useState({
        IS_DECEASED: false,
    })
    const [isReFetch, setIsReFetch] = useState(false)

    //form data state
    const [dataGeneralInfo, setDataGeneralInfo] = useState([])
    const [dataEvent, setDataEvent] = useState([])

    //form state
    const [showEditEvent, setShowEditEvent] = useState(false)
    const [eventType, setEventType] = useState([])

    // Handler
    const handleMappingGeneralInfo = (data) => {
        const dataGeneralInfo = {
            MYSPEC_CODE: data?.MYSPEC_CODE,
            NAME: data?.NAME,
            SPECIMEN: data?.SPECIMEN,
            SCIENTIFIC_NAME: data?.SCIENTIFIC_NAME,
            COMMON_NAME: data?.COMMON_NAME,
            GENDER: data?.GENDER,
            ACQUIRE_DATE: dayjs(data?.ACQUIRE_DATE),
            IS_DECEASED: data?.IS_DECEASED,
        }
        form_general_info.setFieldsValue(dataGeneralInfo)
        setInitialState((prevState) => {
            return {
                ...prevState,
                IS_DECEASED: data?.IS_DECEASED == 1 ? true : false,
                THUMBNAIL: data?.THUMBNAIL,
            }
        })
    }

    const handleMappingEvent = (data) => {
        const temp = {
            EVENT: data?.map((item) => {
                return {
                    MYSPEC_CODE: item?.MYSPEC_CODE,
                    EVENT_CODE: item?.EVENT_CODE,
                    EVENT_TYPE: item?.EVENT_TYPE,
                    EVENT_DATE: dayjs(item?.EVENT_DATE),
                    NOTES: item?.NOTES,
                    UPCOMING_EVENT:
                        item?.UPCOMING_EVENT?.length > 0
                            ? item?.UPCOMING_EVENT?.map((subitem) => {
                                  return {
                                      EVENT_CODE: subitem?.EVENT_CODE,
                                      UPCOMINGEVENT_CODE:
                                          subitem?.UPCOMINGEVENT_CODE,
                                      EVENT_TYPE: subitem?.EVENT_TYPE,
                                      EVENT_DATE: dayjs(subitem?.EVENT_DATE),
                                      NOTES: subitem?.NOTES,
                                      STATUS: subitem?.STATUS,
                                  }
                              })
                            : [],
                }
            }),
        }
        setDataEvent(temp)

        form_event.setFieldsValue({ ["EVENT"]: temp?.EVENT })
    }

    const handleActionSubmit = async () => {
        // alert("test submit")

        const formDataGeneralInfo = form_general_info.getFieldsValue()
        const formDataData = form_data.getFieldsValue()
        const formDataEvent = form_event.getFieldsValue()

        const formData = {
            GENERAL_INFO: formDataGeneralInfo,
            DATA: formDataData,
            EVENT: formDataEvent?.EVENT || [],
        }

        try {
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/myspecimen/update`,
                { ...formData }
            )
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }

            const result = response.data.DATA
            if (result?.SUCCESS) {
                ShowNotif({
                    visible: true,
                    type: "success",
                    title: "Success",
                    subtitle: "Successfuly submit data",
                })

                history.push(PATH_TO_MYSPECIMEN)
            }

            console.log(response)
        } catch (err) {
            console.log(err)
        }
    }

    //fetching data
    const fetchEventType = () => {
        const listEventType = [
            {
                LABEL: "Molting",
                VALUE: "MOLTING",
            },
            {
                LABEL: "Feeding",
                VALUE: "FEEDING",
            },
            {
                LABEL: "Rehouse",
                VALUE: "REHOUSE",
            },
            {
                LABEL: "Pairing",
                VALUE: "PAIRING",
            },
            {
                LABEL: "Shedding",
                VALUE: "SHEDDING",
            },
        ]

        setEventType(listEventType)
    }

    const fetchListSpecimen = async () => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/specimen/list`,
                {}
            )
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const result = response.data.DATA.LIST || []
            const data =
                result?.length > 0
                    ? result.map((item) => {
                          return {
                              VALUE: item?.SPCode,
                              LABEL: item?.SPName,
                          }
                      })
                    : []
            setListSpecimen(data)
        } catch (err) {
            console.log(err)
        }
    }

    const fetchDataMapping = async (myspec_code) => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/myspecimen/get`,
                { MYSPEC_CODE: myspec_code }
            )
            const data = response?.data?.DATA?.LIST
            //Mapping General Info
            handleMappingGeneralInfo(data?.GENERAL_INFO)

            //Mapping Event
            handleMappingEvent(data?.EVENT)

            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
        } catch (err) {
            console.log(err)
        }
    }

    //helpers
    const alignFormState = () => {
        const formData = { ...form_event.getFieldsValue() }
        setDataEvent({ ["EVENT"]: formData?.EVENT })
    }

    //page onload
    useEffect(() => {
        fetchListSpecimen()
        fetchEventType()
    }, [])

    const all_form = {
        form_filter,
        form_general_info,
        form_event,
        form_filter_event,
        form_data,
    }

    const all_state = {
        listSpecimen,
        stateFilter,
        setStateFilter,
        initialState,
        dataEvent,
        setDataEvent,
        showEditEvent,
        setShowEditEvent,
        eventType,
        isReFetch,
        setIsReFetch,
    }

    const all_handler = {
        handleActionSubmit,
    }

    const all_helper = {
        alignFormState,
        fetchDataMapping,
    }

    const provider = {
        ...all_form,
        ...all_state,
        ...all_handler,
        ...all_helper,
    }

    return (
        <MySpecimenContext.Provider value={provider}>
            {children}
        </MySpecimenContext.Provider>
    )
}

export default MySpecimenContextProvider
