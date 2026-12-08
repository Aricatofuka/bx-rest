import type { iBXRestFieldMetadata } from '../base/field-metadata'

export interface iBXRestCatalogProductimageProductImage {
  createTime: string
  detailUrl: string
  downloadUrl: string
  id: number
  name: string
  productId: number
  type: 'DETAIL_PICTURE' | 'PREVIEW_PICTURE' | 'MORE_PHOTO'
}

/** Параметры catalog.productImage.add. */
export interface iBXRestParamCatalogProductImageAdd {
  fields: {
    productId: number
    type?: string
  }
  fileContent: string[]
}

/** Результат catalog.productImage.add. */
export interface iBXRestCatalogProductImageAddResult {
  productImage: iBXRestCatalogProductimageProductImage
}

/** Параметры catalog.productImage.delete. */
export interface iBXRestParamCatalogProductImageDelete {
  productId: number
  id: number
}

/** Параметры catalog.productImage.get. */
export type iBXRestParamCatalogProductImageGet = iBXRestParamCatalogProductImageDelete

/** Результат catalog.productImage.getFields. */
export interface iBXRestCatalogProductImageGetFieldsResult {
  productImage: Record<string, iBXRestFieldMetadata>
}

/** Результат catalog.productImage.list. */
export interface iBXRestCatalogProductImageListResult {
  productImages: {
    createTime?: string
    detailUrl?: string
    downloadUrl?: string
    id?: number
    name?: string
    productId?: number
    type?: 'DETAIL_PICTURE' | 'PREVIEW_PICTURE' | 'MORE_PHOTO'
  }[]
}
