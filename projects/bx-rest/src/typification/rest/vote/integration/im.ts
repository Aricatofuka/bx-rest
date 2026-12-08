/** Параметры vote.Integration.Im.send. */
export interface iBXRestParamVoteIntegrationImSend {
  chatId: number
  IM_MESSAGE_VOTE_DATA: {
    QUESTIONS: {
      QUESTION?: string
      FIELD_TYPE?: number
      ANSWERS?: {
        MESSAGE?: string
      }[]
    }[]
    ANONYMITY?: number
    OPTIONS?: number
  }
  templateId?: string | null
}

/** Результат vote.Integration.Im.send. */
export interface iBXRestVoteIntegrationImSendResult {
  messageId: number
  voteId: number
}
