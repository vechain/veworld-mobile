import { queryClient } from "~Api/QueryProvider"
import { DiscoveryDApp } from "~Constants"
import { VeBetterDaoDapp, VbdDApp } from "~Model"
import { getVeBetterDaoDAppMetadata } from "~Networking"
import { UseDappsWithPaginationSortKey } from "./types"
import { URIUtils } from "~Utils"

export const sortVBDDapps = (sort: UseDappsWithPaginationSortKey) => (a: VeBetterDaoDapp, b: VeBetterDaoDapp) => {
    switch (sort) {
        case "alphabetic_asc":
            return a.name.toLowerCase() > b.name.toLowerCase() ? 1 : -1
        case "alphabetic_desc":
            return a.name.toLowerCase() > b.name.toLowerCase() ? -1 : 1
        case "newest":
            return new Date(b.createdAtTimestamp).getTime() - new Date(a.createdAtTimestamp).getTime()
    }
}

export const fetchVBDMetadata = (dapp: VeBetterDaoDapp) => {
    return queryClient.fetchQuery({
        queryKey: ["DAPP_METADATA", dapp.metadataURI],
        queryFn: () => getVeBetterDaoDAppMetadata(`ipfs://${dapp.metadataURI}`),
    })
}

/**
 * Map a VeBetterDAO app to a Discovery dApp.
 * @returns the mapped dApp, or `undefined` if its `external_url` cannot be parsed (on-chain metadata is not validated),
 * so callers can skip that entry and keep the other apps visible
 */
export const mapVBDDappToDiscoveryDapp = (dapp: VbdDApp): DiscoveryDApp | undefined => {
    let href: string
    try {
        href = new URL(dapp.external_url).origin
    } catch {
        return undefined
    }
    // Non-HTTP(S) URLs such as "vechain.org:443" parse but have an opaque ("null") origin
    if (href === "null") return undefined
    return {
        name: dapp.name,
        href,
        desc: dapp.description,
        createAt: new Date(dapp.createdAtTimestamp).getTime(),
        isCustom: false,
        amountOfNavigations: 0,
        isVeWorldSupported: true,
        veBetterDaoId: dapp.id,
        tags: ["__vebetterdao__internal"],
        iconUri: URIUtils.convertUriToUrlSafe(dapp.logo),
    }
}
