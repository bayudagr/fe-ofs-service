import { lazy, useContext, useEffect, Suspense } from "react"
import { Row, Col, Layout, Typography, Menu, Divider } from "antd"
import { Switch, Route, useHistory } from "react-router-dom"
import { useTranslation } from "lib/hook/useTranslation"
// import SettingWrapper from "component/setting/SettingWrapper"
import { SettingContext } from "context/setting"
import ApplicationPath from "component/global/constant/ApplicationPath"
import Loading from "lib/component/global/Loading"
import SettingWrapper from "../../component/setting/SettingWrapper"
import MenuList from "./MenuList"
import SystemMenuList from "./SystemMenuList"

const Setting = () => {
    const { activeTab, setActiveTab } = useContext(SettingContext)
    const { PATH_TO_SETTING } = ApplicationPath
    const history = useHistory()
    const { menuKeys } = MenuList()
    const { systemMenuList, systemMenuKey } = SystemMenuList(setActiveTab)

    // const label = {
    //     labelSpecimen: useTranslation("Specimen", "Specimen"),
    //     labelEventType: useTranslation("EventType", "Event Type"),
    // }

    // const menuKeys = [
    //     {
    //         label: label.labelSpecimen,
    //         key: "specimen",
    //     },
    //     {
    //         label: label.labelEventType,
    //         key: "event-type",
    //     },
    // ]

    const menuList = menuKeys.map(({ key, label }) => {
        return {
            key: key,
            title: label,
            className: "form-menu-tab-item",
            label: label,
            onClick: () => {
                handleChangeTab(key)
                history.push(`${PATH_TO_SETTING}/${key}`)
            },
        }
    })

    const menuLabel = menuKeys.reduce((prev, curr) => {
        prev[curr.key] = curr.label
        return prev
    }, {})

    const handleChangeTab = (key) => {
        if (activeTab !== key) {
            setActiveTab(key)
        }
    }

    useEffect(() => {
        setActiveTab(["specimen"])
        history.push(`${PATH_TO_SETTING}/${activeTab}`)
    }, [])

    return (
        // <FormLayout>
        //     <Layout.Content className="App-ContentWrapper">
        <Row gutter={16} style={{ height: "100%" }}>
            <Col
                xs={24}
                sm={24}
                md={6}
                lg={6}
                xl={6}
                className="form-menu-tab d-flex-column"
            >
                <Typography.Text className="title-grey">
                    Setting
                </Typography.Text>
                <Menu
                    mode="inline"
                    defaultSelectedKeys={["specimen"]}
                    style={{ height: "100%", marginTop: 8 }}
                    // items={menuList}
                >
                    {menuList?.map((item) => (
                        <Menu.Item {...item}>{item?.label}</Menu.Item>
                    ))}
                    <Divider
                        style={{ margin: "10px 0 5px 0", borderWidth: 2 }}
                    />
                    <Typography.Text className="title-grey">
                        System Setting
                    </Typography.Text>
                    {systemMenuList?.map((item) => (
                        <Menu.Item {...item}>{item?.label}</Menu.Item>
                    ))}
                </Menu>
            </Col>
            <Col
                xs={24}
                sm={24}
                md={18}
                lg={18}
                xl={18}
                style={{
                    height: "100%",
                    overflowY: "auto",
                    padding: 16,
                }}
            >
                <SettingWrapper title={menuLabel[activeTab]}>
                    <Suspense fallback={<Loading />}>
                        <Switch>
                            {menuKeys?.map((menu) => (
                                <Route
                                    key={menu?.key}
                                    path={`${PATH_TO_SETTING}/${menu?.key}`}
                                    component={lazy(() =>
                                        import(`./${menu?.key}`)
                                    )}
                                />
                            ))}
                            {menuKeys?.map((menu) => (
                                <Route
                                    key={`${menu?.key}.edit`}
                                    path={`${PATH_TO_SETTING}/${menu?.key}.edit/:code`}
                                    component={lazy(() =>
                                        import(`./${menu?.key}/Edit`)
                                    )}
                                />
                            ))}
                            {systemMenuKey?.map((menu) => (
                                <Route
                                    key={menu?.key}
                                    path={`${PATH_TO_SETTING}/system-setting/${menu?.key}`}
                                    component={lazy(() =>
                                        import(`./system-setting/${menu?.key}`)
                                    )}
                                />
                            ))}
                            {systemMenuKey?.map((menu) => (
                                <Route
                                    key={`${menu?.key}.edit`}
                                    path={`${PATH_TO_SETTING}/system-setting/${menu?.key}.edit/:code`}
                                    component={lazy(() =>
                                        import(
                                            `./system-setting/${menu?.key}/Edit`
                                        )
                                    )}
                                />
                            ))}
                            <Route
                                component={lazy(() =>
                                    import("lib/component/global/Error404")
                                )}
                            />
                        </Switch>
                    </Suspense>
                </SettingWrapper>
                {/* {menuContent[activeTab]} */}
            </Col>
        </Row>
        //     </Layout.Content>
        // </FormLayout>
    )
}

export default Setting
