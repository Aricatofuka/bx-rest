/** Параметры landing.block.addCard. */
export interface iBXRestParamLandingBlockAddCard {
  scope?: string
  lid: number
  block: number
  selector: string
  content: string
  preventHistory?: boolean
}

/** Параметры landing.block.changeAnchor. */
export interface iBXRestParamLandingBlockChangeAnchor {
  scope?: string
  lid: number
  block: number
  data: string
  preventHistory?: boolean
}

/** Параметры landing.block.changeNodeName. */
export interface iBXRestParamLandingBlockChangeNodeName {
  scope?: string
  lid: number
  block: number
  data: {
    '.landing-block-node-text@2'?: string
    '.landing-block-node-title@0'?: string
  }
  preventHistory?: boolean
}

/** Параметры landing.block.cloneCard. */
export interface iBXRestParamLandingBlockCloneCard {
  scope?: string
  lid: number
  block: number
  selector: string
  preventHistory?: boolean
}

/** Параметры landing.block.getById. */
export interface iBXRestParamLandingBlockGetById {
  scope?: string
  block: number
  params?: {
    edit_mode?: boolean
    deleted?: boolean
    get_content?: boolean
  }
}

/** Результат landing.block.getById. */
export interface iBXRestLandingBlockGetByIdResult {
  active: boolean
  code: string
  content?: string
  css?: string[]
  id: number
  js?: string[]
  lid: number
  meta: {
    CREATED_BY_ID: string
    DATE_CREATE: string
    DATE_MODIFY: string
    DESIGNER_MODE: string
    FAVORITE_META: string
    LANDING_TITLE: string
    LANDING_TPL_CODE: string
    LID: string
    MODIFIED_BY_ID: string
    SITE_TPL_CODE: string
    SITE_TYPE: string
    XML_ID: string
  }
  name: string
}

/** Параметры landing.block.getContent. */
export interface iBXRestParamLandingBlockGetContent {
  scope?: string
  lid: number
  block: number
  editMode?: boolean
  params?: {
    wrapper_show?: boolean
    force_unactive?: boolean
  }
}

/** Результат landing.block.getContent. */
export interface iBXRestLandingBlockGetContentResult {
  access: string
  active: boolean
  anchor: string
  assetStrings: string[]
  content: string
  content_ext: string
  css: string[]
  designed: boolean
  dynamicParams: unknown[]
  id: number
  js: string[]
  lang: string[] | Record<string, string>
  manifest: Record<string, unknown>
  php: boolean
  repoId: number | null
  sections: string
}

/** Параметры landing.block.getContentFromRepository. */
export interface iBXRestParamLandingBlockGetContentFromRepository {
  code: string
}

/** Результат landing.block.getContentFromRepository. */
export type iBXRestLandingBlockGetContentFromRepositoryResult = string | null

/** Результат landing.block.getList. */
export type iBXRestLandingBlockGetListResult = {
  active: boolean
  code: string
  content?: string
  css?: string[]
  id: number
  js?: string[]
  lid: number
  meta: Record<string, string>
  name: string
}[]

/** Результат landing.block.getManifest. */
export interface iBXRestLandingBlockGetManifestResult {
  assets: {
    callbacks: unknown[]
    class: string[]
    css: string[]
    ext: string[]
    js: string[]
  }
  attrs: Record<string, {
    name: string
    attribute: string
    type: string
    hidden?: boolean
    items?: {
      name: string
      value: string
    }[]
  }[]>
  block: {
    dynamic: boolean
    name: string
    section: string[]
    subtype?: string | string[]
    attrsFormDescription?: string
  }
  callbacks: Record<string, Record<string, unknown>>
  cards: unknown[]
  code: string
  menu: unknown[]
  namespace: string
  nodes: Record<string, {
    type: string
    code: string
  }>
  preview: string
  style: Record<string, unknown>
  timestamp: number
}

/** Результат landing.block.getManifestFile. */
export interface iBXRestLandingBlockGetManifestFileResult {
  assets?: Record<string, string[]>
  attrs?: Record<string, unknown>
  block?: Record<string, unknown>
  cards?: Record<string, {
    name: string
    label: string[]
  }>
  menu?: Record<string, unknown>
  nodes?: Record<string, {
    name: string
    type: string
    allowInlineEdit?: boolean
    create2xByDefault?: boolean
    dimensions?: {
      width: number
      height: number
    }
    useInDesigner?: boolean
  }>
  style?: Record<string, unknown>
}

/** Параметры landing.block.getRepository. */
export interface iBXRestParamLandingBlockGetRepository {
  section?: string
  scope?: string
}

export interface iBXRestLandingRepositoryBlock {
  id: string | null
  name: string
  namespace: string
  new: boolean
  version?: string | null
  type: string[]
  section: string | string[]
  system?: boolean
  description: string | null
  preview: string
  restricted: boolean
  repo_id: number | string | false
  app_code: string | false
  only_for_license?: string
  requires_updates: boolean
}

export interface iBXRestLandingRepositorySection {
  name: string
  meta?: Record<string, unknown> | unknown[]
  new: boolean
  type?: string | string[] | null
  specialType?: string | null
  separator: boolean
  app_code: string | false
  items: Record<string, iBXRestLandingRepositoryBlock>
}

/** Одна секция, все секции по их кодам или false для неизвестного кода секции. */
export type iBXRestLandingBlockGetRepositoryResult =
  | iBXRestLandingRepositorySection
  | Record<string, iBXRestLandingRepositorySection>
  | false

/** Параметры landing.block.updateAttrs. */
export interface iBXRestParamLandingBlockUpdateAttrs {
  scope?: string
  lid: number
  block: number
  data: Record<string, Record<string, string>>
}

/** Параметры landing.block.updateCards. */
export interface iBXRestParamLandingBlockUpdateCards {
  scope?: string
  lid: number
  block: number
  data: Record<string, {
    source?: {
      type?: string
      value?: number | string
    }[]
    values?: Record<string, unknown>[]
  }>
}

/** Параметры landing.block.updateContent. */
export interface iBXRestParamLandingBlockUpdateContent {
  scope?: string
  lid: number
  block: number
  content: string
  designed?: boolean
  preventHistory?: boolean
}

/** Результат landing.block.updateContent. */
export type iBXRestLandingBlockUpdateContentResult = boolean | null

/** Параметры landing.block.updateNodes. */
export interface iBXRestParamLandingBlockUpdateNodes {
  scope?: string
  lid: number
  block: number
  data: Record<string, string | string[] | Record<string, unknown>>
  additional?: {
    appendMenu?: boolean
  }
  preventHistory?: boolean
}

export interface iBXRestLandingBlockStyle {
  classList?: string[]
  affect?: string[]
  style?: Record<string, string | number>
}

/** Параметры landing.block.updateStyles. */
export interface iBXRestParamLandingBlockUpdateStyles {
  scope?: string
  lid: number
  block: number
  data: iBXRestLandingBlockStyle & Record<string, iBXRestLandingBlockStyle | string[] | Record<string, unknown>>
  preventHistory?: boolean
}

/** Параметры landing.block.uploadFile. */
export interface iBXRestParamLandingBlockUploadFile {
  scope?: string
  block: number
  picture: string | [fileName: string, base64Content: string]
  ext?: string
  params?: {
    width?: number
    height?: number
    resize_type?: number
  }
  temp?: boolean | number
}

/** Результат landing.block.uploadFile. */
export interface iBXRestLandingBlockUploadFileResult {
  id: number
  src: string
}
