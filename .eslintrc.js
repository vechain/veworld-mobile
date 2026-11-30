module.exports = {
    root: true,
    extends: ["@react-native/eslint-config", "plugin:prettier/recommended"],
    parser: "@typescript-eslint/parser",
    plugins: ["@typescript-eslint", "i18next", "es"],
    ignorePatterns: ["src/i18n/*", "coverage/*", "src/Generated/*", "cli-tools/json-abi-to-ts/build/*"],
    overrides: [
        {
            files: ["*.ts", "*.tsx", "*.js", "*.jsx"],
            rules: {
                "prettier/prettier": ["error", { semi: false }],
                "@typescript-eslint/no-shadow": ["error"],
                "no-shadow": "off",
                "no-undef": "off",
                semi: "off",
                curly: "off",
                quotes: [2, "double", { avoidEscape: true }],
                "max-len": ["error", { code: 120, comments: 220 }],
                "i18next/no-literal-string": "error",
                "no-console": "error",
                "no-duplicate-imports": "error",
                "@typescript-eslint/no-unused-vars": "error",
                "no-useless-escape": "error",
                "react-native/no-inline-styles": "error",
                "es/no-numeric-separators": "error",
                "no-restricted-imports": [
                    "error",
                    {
                        paths: ["react-native", "@gorhom/bottom-sheet"].map(name => ({
                            name,
                            importNames: [
                                "TouchableOpacity",
                                "TouchableHighlight",
                                "TouchableWithoutFeedback",
                                "Pressable",
                            ],
                            message:
                                "These drop taps inside Reanimated transforms on iOS. Use TouchableOpacity from " +
                                "~Components or Pressable from react-native-gesture-handler.",
                        })),
                        patterns: [
                            {
                                group: ["react-native"],
                                importNames: ["Modal"],
                                message:
                                    "Gesture Handler touchables are dead inside it on Android. Use Modal from ~Components.",
                            },
                        ],
                    },
                ],
            },
        },
        {
            files: ["./src//Assets/**/*"],
            rules: {
                "max-len": "off",
            },
        },
        {
            files: ["./scripts/*.ts"],
            rules: {
                "no-console": "off",
            },
        },
    ],
}
