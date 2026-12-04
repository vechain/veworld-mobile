import * as Haptics from "expo-haptics"
import { PlatformUtils } from "~Utils"

/**
 *
 * @param level "Success" | "Warning" | "Error"
 * @info https://docs.expo.io/versions/latest/sdk/haptics/
 * @description Use for toasts, and on CTAs when it's the final step in a flow (ex: "Create Wallet")
 */
const triggerNotification = async ({ level }: { level: "Success" | "Warning" | "Error" }) => {
    const _level = Haptics.NotificationFeedbackType[level]
    try {
        await Haptics.notificationAsync(_level)
    } catch {
        // expo-haptics rejects on some Android builds; a missed buzz must not abort the caller's flow.
    }
}

/**
 *
 * @param level "Light" | "Medium" | "Heavy"
 * @info https://docs.expo.io/versions/latest/sdk/haptics/
 * @description Use for every other user interaction (ex: "Tap"). Base level on the importance of the action. Avoid using heavy.
 */
const triggerImpact = async ({ level }: { level: "Light" | "Medium" | "Heavy" }) => {
    if (PlatformUtils.isIOS()) {
        const _level = Haptics.ImpactFeedbackStyle[level]
        try {
            await Haptics.impactAsync(_level)
        } catch {}
    }
}

const triggerHaptics = async ({
    haptics,
}: {
    haptics: "Light" | "Medium" | "Heavy" | "Success" | "Warning" | "Error"
}) => {
    if (PlatformUtils.isIOS()) {
        if (haptics === "Success" || haptics === "Warning" || haptics === "Error") {
            await triggerNotification({ level: haptics })
        } else if (haptics === "Light" || haptics === "Medium" || haptics === "Heavy") {
            await triggerImpact({ level: haptics })
        }
    }
}

export default {
    triggerNotification,
    triggerImpact,
    triggerHaptics,
}
