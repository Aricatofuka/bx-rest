import type { iBXRestCatalogPropertyValue } from '../catalog'
export interface iBXRestCatalogProductDetailPicture {
  id: string
  url: string
  urlMachine: string
}

/** Параметры catalog.product.add. */
export interface iBXRestParamCatalogProductAdd {
  fields: {
    iblockId: number
    name: string
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    createdBy?: number
    modifiedBy?: number
    dateActiveFrom?: string
    dateActiveTo?: string
    dateCreate?: string
    iblockSectionId?: number
    iblockSection?: number[]
    previewText?: string
    previewTextType?: string
    previewPicture?: {
      fileData: [string, string]
    }
    detailText?: string
    detailTextType?: string
    detailPicture?: Record<string, unknown>
    quantity?: number
    quantityReserved?: number
    quantityTrace?: string
    canBuyZero?: string
    subscribe?: string
    vatId?: number
    vatIncluded?: string
    purchasingPrice?: number
    purchasingCurrency?: string
    barcodeMulti?: string
    weight?: number
    length?: number
    width?: number
    height?: number
    measure?: number
    recurSchemeLength?: number
    recurSchemeType?: string
    trialPriceId?: number
    withoutOrder?: string
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}

/** Результат catalog.product.add. */
export interface iBXRestCatalogProductAddResult {
  element: {
    active: string
    code: string | null
    dateCreate: string
    detailPicture: iBXRestCatalogProductDetailPicture | null
    iblockId: number
    iblockSection: number[] | null
    iblockSectionId: number | null
    id: number
    name: string
    previewPicture: iBXRestCatalogProductDetailPicture | null
    timestampX: string
    xmlId: string
    available?: string
    barcodeMulti?: string
    bundle?: string
    canBuyZero?: string
    createdBy?: number
    dateActiveFrom?: null
    dateActiveTo?: null
    detailText?: null
    detailTextType?: string
    height?: null
    length?: null
    measure?: number
    modifiedBy?: number
    previewText?: string
    previewTextType?: string
    purchasingCurrency?: null
    purchasingPrice?: null
    quantity?: null
    quantityReserved?: null
    quantityTrace?: string
    recurSchemeLength?: null
    recurSchemeType?: string
    sort?: number
    subscribe?: string
    trialPriceId?: null
    type?: number
    vatId?: number
    vatIncluded?: string
    weight?: number
    width?: null
    withoutOrder?: string
    [property: `property${number}`]: unknown
    [field: string]: unknown
  }
}

/** Параметры catalog.product.download. */
export interface iBXRestParamCatalogProductDownload {
  fields: {
    fileId: number
    productId: number
    fieldName: string
  }
}

/** Результат catalog.product.get. */
export interface iBXRestCatalogProductGetResult {
  product: {
    active: string
    available: string
    bundle: string
    canBuyZero: string
    code: string
    createdBy: number
    dateActiveFrom: string | null
    dateActiveTo: string | null
    dateCreate: string | null
    detailPicture: iBXRestCatalogProductDetailPicture | null
    detailText: string | null
    detailTextType: string
    height: number
    iblockId: number
    iblockSectionId: number
    id: number
    length: number
    measure: number
    modifiedBy: number
    name: string
    previewPicture: iBXRestCatalogProductDetailPicture | null
    previewText: string | null
    previewTextType: string
    purchasingCurrency: string
    purchasingPrice: string
    quantity: number
    quantityReserved: number
    quantityTrace: string
    sort: number
    subscribe: string
    timestampX: string | null
    type: number
    vatId: number
    vatIncluded: string
    weight: number
    width: number
    xmlId: string
    barcodeMulti?: string
    iblockSection?: number[]
    recurSchemeLength?: null
    recurSchemeType?: string
    trialPriceId?: null
    withoutOrder?: string
    [property: `property${number}`]: unknown
  }
}

/** Результат catalog.product.getFieldsByFilter. */
export interface iBXRestCatalogProductGetFieldsByFilterResult {
  product: Record<string, {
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

/** Результат catalog.product.list. */
export interface iBXRestCatalogProductListResult {
  products: {
    active?: string
    available?: string
    bundle?: string
    canBuyZero?: string
    code?: string
    createdBy?: number
    dateActiveFrom?: string | null
    dateActiveTo?: string | null
    dateCreate?: string | null
    detailPicture?: iBXRestCatalogProductDetailPicture | null
    detailText?: string | null
    detailTextType?: string
    height?: number
    iblockId?: number
    iblockSectionId?: number | null
    id?: number
    length?: number
    measure?: number | null
    modifiedBy?: number
    name?: string
    previewPicture?: iBXRestCatalogProductDetailPicture | null
    previewText?: string | null
    previewTextType?: string
    purchasingCurrency?: string | null
    purchasingPrice?: number | null
    quantity?: number
    quantityReserved?: number
    quantityTrace?: string
    sort?: number
    subscribe?: string | null
    timestampX?: string | null
    type?: number
    vatId?: number | null
    vatIncluded?: string | null
    weight?: number
    width?: number
    xmlId?: string | null
    barcodeMulti?: string
    iblockSection?: number[]
    recurSchemeLength?: number | null
    recurSchemeType?: string | null
    trialPriceId?: number | null
    withoutOrder?: string | null
    [property: `property${number}`]: unknown
  }[]
}

/** Параметры catalog.product.update. */
export interface iBXRestParamCatalogProductUpdate {
  id: number
  fields: {
    name?: string
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    createdBy?: number
    modifiedBy?: number
    dateActiveFrom?: string
    dateActiveTo?: string
    dateCreate?: string
    iblockSectionId?: number
    iblockSection?: number[]
    previewText?: string
    previewTextType?: string
    previewPicture?: Record<string, unknown>
    detailText?: string
    detailTextType?: string
    detailPicture?: {
      fileData: [string, string]
    }
    quantity?: number
    quantityReserved?: number
    quantityTrace?: string
    canBuyZero?: string
    subscribe?: string
    vatId?: number
    vatIncluded?: string
    purchasingPrice?: number
    purchasingCurrency?: string
    barcodeMulti?: string
    weight?: number
    length?: number
    width?: number
    height?: number
    measure?: number
    recurSchemeLength?: number
    recurSchemeType?: string
    trialPriceId?: number
    withoutOrder?: string
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}
