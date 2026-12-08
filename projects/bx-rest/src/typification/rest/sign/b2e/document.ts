export interface iBXRestSignB2eDocumentState {
  code: string
  name: string
}

export interface iBXRestSignB2eDocumentUser {
  employeeCode: string
  employeeId: number
  userId: number
}

export interface iBXRestSignB2eDocumentMembers {
  party: number
  role: string
  state: iBXRestSignB2eDocumentState
  uid: string
  user: iBXRestSignB2eDocumentUser
}

/** Результат sign.b2e.document.get. */
export interface iBXRestSignB2eDocumentGetResult {
  members: iBXRestSignB2eDocumentMembers[]
  state: iBXRestSignB2eDocumentState
  uid: string
}

export type iBXRestSignB2eDocumentParticipant =
  | { userId: number; employeeCode?: string; employeeId?: number }
  | { userId?: number; employeeCode: string; employeeId?: number }
  | { userId?: number; employeeCode?: string; employeeId: number }

export type iBXRestSignB2eDocumentRole = 'signer' | 'assignee' | 'reviewer' | 'editor'

export type iBXRestSignB2eDocumentCompany =
  | { crmId: number; uuid?: string }
  | { crmId?: number; uuid: string }

/** Параметры sign.b2e.document.send. */
export interface iBXRestParamSignB2eDocumentSend {
  fields: {
    company: iBXRestSignB2eDocumentCompany
    members: (iBXRestSignB2eDocumentParticipant & { role: iBXRestSignB2eDocumentRole })[]
    responsible: iBXRestSignB2eDocumentParticipant & { role?: iBXRestSignB2eDocumentRole }
    companyProviderUid: string
    files: {
      fileName: string
      fileType: string
      fileContent: string
    }[]
    regionDocumentType: string
    externalSettings: {
      externalId: string
      externalDateCreate: string
    }
    language?: string
    message?: string
  }
  language?: string
}
