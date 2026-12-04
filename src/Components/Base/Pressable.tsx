// eslint-disable-next-line no-restricted-imports
import { Platform, Pressable as RNPressable } from "react-native"
// eslint-disable-next-line no-restricted-imports
import { Pressable as GHPressable } from "react-native-gesture-handler"

// Same split as TouchableOpacity: on Android the GH Pressable fires onPress when a scroll starts on it.
export const Pressable = (Platform.OS === "android" ? RNPressable : GHPressable) as typeof GHPressable
