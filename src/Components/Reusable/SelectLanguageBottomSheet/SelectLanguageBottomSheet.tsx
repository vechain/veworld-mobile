import React, { RefObject, useCallback } from "react"
import { BaseText, BaseTouchableBox, BaseView, BaseBottomSheet, BaseIcon } from "~Components/Base"
import { Locales, useI18nContext } from "~i18n"
import { useBottomSheetModal } from "~Hooks/useBottomSheet"
import { useThemedStyles } from "~Hooks/useTheme"
import { StyleSheet } from "react-native"
import { BottomSheetModal } from "@gorhom/bottom-sheet"
import { languages } from "~Model"
import { COLORS, ColorThemeType } from "~Constants"
import { selectLanguage, setLanguage, useAppDispatch, useAppSelector } from "~Storage/Redux"

type Props = { bsRef: RefObject<BottomSheetModal> }

export const SelectLanguageBottomSheet = ({ bsRef }: Props) => {
    const selectedLanguage = useAppSelector(selectLanguage)

    const dispatch = useAppDispatch()
    const { LL, setLocale } = useI18nContext()
    const { styles, theme } = useThemedStyles(baseStyles)
    const { ref, onClose } = useBottomSheetModal({ externalRef: bsRef })

    const handleSelectLanguage = useCallback(
        (language: Locales) => {
            dispatch(setLanguage(language))
            setLocale(language)
            onClose()
        },
        [onClose, setLocale, dispatch],
    )

    return (
        <BaseBottomSheet
            dynamicHeight
            ref={ref}
            enableContentPanningGesture={false}
            stickyIndices={[0]}
            backgroundStyle={styles.background}>
            <BaseView
                bg={theme.isDark ? COLORS.DARK_PURPLE : theme.colors.background}
                flexDirection="column"
                justifyContent="space-between"
                w={100}
                alignItems="flex-start"
                pb={24}
                gap={8}>
                <BaseView flexDirection="row" alignItems="flex-start" gap={12}>
                    <BaseIcon name="icon-globe" size={20} color={theme.isDark ? COLORS.WHITE : COLORS.PRIMARY_900} />
                    <BaseText typographyFont="subTitleSemiBold">{LL.SB_SELECT_LANGUAGE()}</BaseText>
                </BaseView>
                <BaseText typographyFont="bodyMedium" color={theme.isDark ? COLORS.GREY_300 : COLORS.GREY_600}>
                    {LL.SB_SELECT_LANGUAGE_DESC()}
                </BaseText>
            </BaseView>
            {languages.map((item, index) => {
                const isSelected = item.code === selectedLanguage

                return (
                    <BaseTouchableBox
                        key={item.code}
                        haptics="Light"
                        action={() => {
                            handleSelectLanguage(item.code as Locales)
                        }}
                        containerStyle={[styles.languageContainer, index > 0 && styles.languageSpacing]}
                        innerContainerStyle={[styles.innerContainer, isSelected && styles.selectedInnerContainer]}>
                        <BaseText
                            numberOfLines={1}
                            typographyFont={isSelected ? "bodySemiBold" : "body"}
                            color={theme.isDark ? COLORS.GREY_100 : COLORS.GREY_600}
                            style={isSelected && styles.selectedItem}>
                            {item.name}
                        </BaseText>
                        {isSelected && (
                            <BaseIcon
                                name="icon-check"
                                color={theme.isDark ? COLORS.LIME_GREEN : COLORS.PURPLE}
                                size={24}
                            />
                        )}
                    </BaseTouchableBox>
                )
            })}
        </BaseBottomSheet>
    )
}

const baseStyles = (theme: ColorThemeType) =>
    StyleSheet.create({
        background: {
            backgroundColor: theme.isDark ? COLORS.DARK_PURPLE : theme.colors.background,
        },
        languageContainer: {
            borderRadius: 8,
        },
        innerContainer: {
            justifyContent: "space-between",
            paddingHorizontal: 16,
            paddingVertical: 22,
            borderWidth: 1,
            borderColor: theme.isDark ? "transparent" : COLORS.GREY_200,
            borderRadius: 8,
            backgroundColor: theme.isDark ? COLORS.PURPLE : COLORS.WHITE,
        },
        selectedInnerContainer: {
            borderWidth: 2,
            borderColor: theme.isDark ? COLORS.LIME_GREEN : COLORS.PURPLE,
        },
        languageSpacing: {
            marginTop: 8,
        },
        selectedItem: {
            color: theme.isDark ? COLORS.LIME_GREEN : COLORS.PURPLE,
        },
    })
