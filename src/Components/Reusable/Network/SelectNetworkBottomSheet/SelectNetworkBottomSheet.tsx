import { BottomSheetModal } from "@gorhom/bottom-sheet"
import { useNavigation } from "@react-navigation/native"
import React, { useCallback } from "react"
import { StyleSheet } from "react-native"
import { BaseBottomSheet, BaseIcon, BaseText, BaseView, TouchableOpacity } from "~Components"
import { COLORS, ColorThemeType } from "~Constants"
import { useThemedStyles } from "~Hooks"
import { useNetworkList } from "~Hooks/useNetworkList"
import { useI18nContext } from "~i18n"
import { Routes } from "~Navigation"
import { useAppSelector } from "~Storage/Redux"
import { selectSelectedNetwork } from "~Storage/Redux/Selectors"
import { NetworkBox } from "../NetworkBox"

type Props = {
    onClose: () => void
}

export const SelectNetworkBottomSheet = React.forwardRef<BottomSheetModal, Props>(({ onClose }, ref) => {
    const { LL } = useI18nContext()
    const { styles, theme } = useThemedStyles(baseStyles)
    const selectedNetwork = useAppSelector(selectSelectedNetwork)

    const nav = useNavigation()

    const { sections, onPress } = useNetworkList({ onNetworkSelected: onClose })

    const onSettingsClick = useCallback(() => {
        nav.navigate(Routes.SETTINGS_NETWORK)
        onClose()
    }, [nav, onClose])

    return (
        <BaseBottomSheet
            floating
            dynamicHeight
            enableContentPanningGesture={false}
            stickyIndices={[0]}
            ref={ref}
            backgroundStyle={styles.background}>
            <BaseView flexDirection="row" alignItems="center" gap={12} pb={24} style={styles.background}>
                <BaseView flex={1} gap={8}>
                    <BaseView flexDirection="row" alignItems="flex-start" gap={12}>
                        <BaseIcon
                            name="icon-globe"
                            size={20}
                            color={theme.isDark ? COLORS.WHITE : COLORS.PRIMARY_900}
                        />
                        <BaseText typographyFont="subTitleSemiBold" style={styles.title}>
                            {LL.NETWORKS_BS_TITLE()}
                        </BaseText>
                    </BaseView>
                    <BaseText typographyFont="bodyMedium" color={theme.isDark ? COLORS.GREY_300 : COLORS.GREY_600}>
                        {LL.NETWORKS_BS_SUBTITLE()}
                    </BaseText>
                </BaseView>
                <TouchableOpacity onPress={onSettingsClick} style={styles.settingsBtn}>
                    <BaseIcon name="icon-settings" color={theme.isDark ? COLORS.WHITE : COLORS.PRIMARY_900} size={16} />
                </TouchableOpacity>
            </BaseView>
            {sections.map((section, index) => (
                <BaseView key={section.title} gap={8} mt={index === 0 ? 0 : 24}>
                    <BaseText typographyFont="bodySemiBold" color={theme.isDark ? COLORS.GREY_300 : COLORS.PURPLE}>
                        {section.title}
                    </BaseText>
                    {section.data.map(network => (
                        <NetworkBox
                            key={network.id}
                            network={network}
                            isSelected={selectedNetwork.id === network.id}
                            onPress={onPress}
                        />
                    ))}
                </BaseView>
            ))}
        </BaseBottomSheet>
    )
})

const baseStyles = (theme: ColorThemeType) =>
    StyleSheet.create({
        title: {
            flexShrink: 1,
        },
        settingsBtn: {
            backgroundColor: theme.isDark ? COLORS.PURPLE : COLORS.WHITE,
            padding: 8,
            borderWidth: 1,
            borderColor: theme.isDark ? "transparent" : COLORS.GREY_200,
            borderRadius: 6,
        },
        background: {
            backgroundColor: theme.isDark ? COLORS.DARK_PURPLE : COLORS.APP_BACKGROUND_LIGHT,
        },
    })
