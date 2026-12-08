import type { iBXRestCatalogPropertyValue } from '../../catalog'
export interface iBXRestCatalogProductOfferDetailPicture {
  id: string
  url: string
  urlMachine: string
}

export interface iBXRestCatalogProductOfferParentId {
  value: string
  valueEnum?: string
  valueId: string
}

/** Параметры catalog.product.offer.add. */
export interface iBXRestParamCatalogProductOfferAdd {
  fields: {
    iblockId: number
    name: string
    parentId?: number
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    createdBy?: number
    modifiedBy?: number
    iblockSectionId?: number
    previewText?: string
    previewTextType?: string
    detailText?: string
    detailTextType?: string
    previewPicture?: {
      fileData: [string, string]
    }
    detailPicture?: Record<string, unknown>
    measure?: number
    vatId?: number
    vatIncluded?: string
    purchasingPrice?: number
    purchasingCurrency?: string
    quantity?: number
    quantityReserved?: number
    quantityTrace?: string
    canBuyZero?: string
    subscribe?: string
    barcodeMulti?: string
    weight?: number
    length?: number
    width?: number
    height?: number
    recurSchemeLength?: number
    recurSchemeType?: string
    trialPriceId?: number
    withoutOrder?: string
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}

/** Результат catalog.product.offer.add. */
export interface iBXRestCatalogProductOfferAddResult {
  offer: {
    active: string
    available: string
    code: string | null
    dateCreate: string
    detailPicture: iBXRestCatalogProductOfferDetailPicture | null
    iblockId: number
    id: number
    name: string
    parentId: iBXRestCatalogProductOfferParentId | null
    previewPicture: iBXRestCatalogProductOfferDetailPicture | null
    purchasingCurrency?: string | null
    purchasingPrice?: string | null
    quantity: number | null
    sort: number | null
    timestampX: string
    type: number
    xmlId: string
    barcodeMulti?: string
    bundle?: string
    canBuyZero?: string
    createdBy?: number
    dateActiveFrom?: null
    dateActiveTo?: null
    detailText?: null
    detailTextType?: string
    height?: number
    iblockSection?: null
    iblockSectionId?: null
    length?: number
    measure?: number
    modifiedBy?: number
    previewText?: string
    previewTextType?: string
    quantityReserved?: null
    quantityTrace?: string
    recurSchemeLength?: null
    recurSchemeType?: string
    subscribe?: string
    trialPriceId?: null
    vatId?: number
    vatIncluded?: string
    weight?: number
    width?: number
    withoutOrder?: string
    [property: `property${number}`]: unknown
  }
}

/** Параметры catalog.product.offer.download. */
export interface iBXRestParamCatalogProductOfferDownload {
  fields: {
    fileId: number
    productId: number
    fieldName: string
  }
}

/** Результат catalog.product.offer.getFieldsByFilter. */
export interface iBXRestCatalogProductOfferGetFieldsByFilterResult {
  offer: Record<string, {
    isImmutable: boolean
    isReadOnly: boolean
    isRequired: boolean
    name: string
    type: string
    isDynamic?: boolean
    isMultiple?: boolean
    propertyType?: string
    userType?: string | null
  }>
}

/** Результат catalog.product.offer.list. */
export interface iBXRestCatalogProductOfferListResult {
  offers: {
    active?: string
    iblockId?: number
    id?: number
    name?: string
    parentId?: iBXRestCatalogProductOfferParentId | null
    sort?: number | null
    [property: `property${number}`]: unknown
  }[]
}

/** Параметры catalog.product.offer.update. */
export interface iBXRestParamCatalogProductOfferUpdate {
  id: number
  fields: {
    iblockId?: unknown
    name?: string
    parentId?: number
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    modifiedBy?: number
    iblockSectionId?: number
    previewText?: string
    previewTextType?: string
    detailText?: string
    detailTextType?: string
    previewPicture?: Record<string, unknown>
    detailPicture?: Record<string, unknown>
    measure?: number
    vatId?: number
    vatIncluded?: string
    purchasingPrice?: number
    purchasingCurrency?: string
    quantity?: number
    quantityReserved?: number
    quantityTrace?: string
    canBuyZero?: string
    subscribe?: string
    barcodeMulti?: string
    weight?: number
    length?: number
    width?: number
    height?: number
    recurSchemeLength?: number
    recurSchemeType?: string
    trialPriceId?: number
    withoutOrder?: string
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}
