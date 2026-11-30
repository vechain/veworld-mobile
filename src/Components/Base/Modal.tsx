import React from "react"
// eslint-disable-next-line no-restricted-imports
import { Modal as RNModal, ModalProps, StyleSheet } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"

// Android shows a Modal in its own window, outside the app's GestureHandlerRootView, where Gesture Handler
// touchables (Pressable, TouchableOpacity from ~Components) never receive touches.
export const Modal = ({ children, ...props }: ModalProps) => (
    <RNModal {...props}>
        <GestureHandlerRootView style={styles.root}>{children}</GestureHandlerRootView>
    </RNModal>
)

const styles = StyleSheet.create({
    root: { flex: 1 },
})
