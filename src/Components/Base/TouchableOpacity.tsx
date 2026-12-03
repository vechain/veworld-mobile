import React from "react"
// eslint-disable-next-line no-restricted-imports
import { Platform, StyleSheet, TouchableOpacity as RNTouchableOpacity } from "react-native"
import { Touchable, TouchableProps } from "react-native-gesture-handler"

export type TouchableOpacityProps = Omit<TouchableProps, "ref">

const refuseResponder = () => false

// React Native's touchables validate presses against the shadow tree, which IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS
// leaves stale under Reanimated transforms (software-mansion/react-native-reanimated#10121). This button
// hit-tests natively instead, keeping React Native's TouchableOpacity defaults and disabled behaviour.
export const TouchableOpacity = ({
    activeOpacity = 0.2,
    disabled = false,
    accessible = true,
    accessibilityState,
    style,
    ...rest
}: TouchableOpacityProps & Pick<TouchableProps, "ref">) => {
    // The Reanimated bug is iOS-only; on Android the GH touchable fires taps when a scroll starts on it.
    if (Platform.OS === "android")
        return (
            <RNTouchableOpacity
                {...(rest as object)}
                style={style}
                disabled={disabled}
                accessible={accessible}
                accessibilityState={{ disabled, ...accessibilityState }}
                activeOpacity={activeOpacity}
            />
        )

    const flatStyle = StyleSheet.flatten(style)
    const defaultOpacity = typeof flatStyle?.opacity === "number" ? flatStyle.opacity : 1

    return (
        <Touchable
            {...rest}
            style={flatStyle}
            disabled={disabled}
            accessible={accessible}
            accessibilityState={{ disabled, ...accessibilityState }}
            defaultOpacity={defaultOpacity}
            activeOpacity={activeOpacity}
            onStartShouldSetResponder={disabled ? refuseResponder : undefined}
        />
    )
}
