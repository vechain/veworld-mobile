import { useCallback } from "react"
import { DiscoveryDApp } from "~Constants"
import { useVeBetterDaoDapps } from "~Hooks/useFetchFeaturedDApps"
import { VeBetterDaoDAppMetadata } from "~Model"
import { DAppUtils, URIUtils } from "~Utils"

type Args = {
    /**
     * Size of the favicon, if there's no logo
     * @default 64
     */
    size?: number
}

type FnArgs = {
    app: VeBetterDaoDAppMetadata | DiscoveryDApp | undefined
}

export const useDynamicAppLogo = ({ size = 64 }: Args = {}) => {
    const { data: vbdApps } = useVeBetterDaoDapps()

    return useCallback(
        ({ app }: FnArgs) => {
            if (!app) return process.env.REACT_APP_GOOGLE_FAVICON_URL!
            if ("external_url" in app) {
                //It's a VBD app. The logo comes from on-chain metadata and can be empty/invalid:
                //fall back to the dApp favicon (generic icon if none) instead of throwing
                return (
                    URIUtils.convertUriToUrlSafe(app.logo) ??
                    DAppUtils.generateFaviconUrlSafe(app.external_url, { size })
                )
            }
            if (app.veBetterDaoId) {
                const foundVbdApp = vbdApps?.find(vbd => vbd.id === app.veBetterDaoId)
                const vbdLogo = foundVbdApp && URIUtils.convertUriToUrlSafe(foundVbdApp.logo)
                if (vbdLogo) return vbdLogo
            }
            //IconURI takes precedence, since it could contain a cache bust query parameter that updates the cache on Android.
            if (app.iconUri) return app.iconUri
            if (app.id) return DAppUtils.getAppHubIconUrl(app.id)
            return DAppUtils.generateFaviconUrl(app.href, { size })
        },
        [size, vbdApps],
    )
}
