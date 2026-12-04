import * as Haptics from "expo-haptics"
import HapticsService from "./HapticsService"

jest.mock("expo-haptics", () => ({
    ImpactFeedbackStyle: { Light: "light", Medium: "medium", Heavy: "heavy" },
    NotificationFeedbackType: { Success: "success", Warning: "warning", Error: "error" },
    impactAsync: jest.fn(),
    notificationAsync: jest.fn(),
}))

describe("HapticsService", () => {
    it("resolves when the notification haptic rejects", async () => {
        ;(Haptics.notificationAsync as jest.Mock).mockRejectedValueOnce(new Error("NoSuchMethodError"))
        await expect(HapticsService.triggerNotification({ level: "Success" })).resolves.toBeUndefined()
        expect(Haptics.notificationAsync).toHaveBeenCalledWith("success")
    })

    it("resolves when the impact haptic rejects", async () => {
        ;(Haptics.impactAsync as jest.Mock).mockRejectedValueOnce(new Error("NoSuchMethodError"))
        await expect(HapticsService.triggerImpact({ level: "Light" })).resolves.toBeUndefined()
    })
})
