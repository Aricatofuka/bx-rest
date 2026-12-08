export interface iBXRestDocumentgeneratorRoleDocuments {
  modify: string
  view: string
}

export interface iBXRestDocumentgeneratorRoleDOCUMENTS {
  MODIFY?: string
  VIEW?: string
}

export interface iBXRestDocumentgeneratorRolePermissions {
  documents: iBXRestDocumentgeneratorRoleDocuments
  settings: {
    modify: string
  }
  templates: {
    modify: string
  }
}

export interface iBXRestDocumentgeneratorRolePermissions2 {
  SETTINGS?: {
    MODIFY?: string
  }
  TEMPLATES?: {
    MODIFY?: string
  }
  DOCUMENTS?: iBXRestDocumentgeneratorRoleDOCUMENTS
}

export interface iBXRestDocumentgeneratorRole {
  code: string
  id: number
  name: string
  permissions: iBXRestDocumentgeneratorRolePermissions
}

/** Параметры documentgenerator.role.add. */
export interface iBXRestParamDocumentgeneratorRoleAdd {
  fields: {
    name: string
    code?: string
    permissions?: iBXRestDocumentgeneratorRolePermissions2
  }
}

/** Результат documentgenerator.role.add. */
export interface iBXRestDocumentgeneratorRoleAddResult {
  role: iBXRestDocumentgeneratorRole
}

/** Параметры documentgenerator.role.delete. */
export interface iBXRestParamDocumentgeneratorRoleDelete {
  id: number
}

/** Параметры documentgenerator.role.fillaccesses. */
export interface iBXRestParamDocumentgeneratorRoleFillaccesses {
  accesses?: {
    roleId: number
    accessCode: string
  }[]
}

/** Результат documentgenerator.role.list. */
export interface iBXRestDocumentgeneratorRoleListResult {
  roles: {
    code: string
    id: number
    name: string
  }[]
}

/** Параметры documentgenerator.role.update. */
export interface iBXRestParamDocumentgeneratorRoleUpdate {
  id: number
  fields: {
    name?: string
    code?: string
    permissions?: iBXRestDocumentgeneratorRolePermissions2
  }
}
