import type { iBXRestParamVoteAttachedVoteGet } from './attached-vote/get'

export interface iBXRestVoteAttachedvoteItems {
  ANONYMITY: number
  canEdit: boolean
  canRevote: boolean
  canVote: boolean
  COUNTER: number
  downloadUrl: string
  entityId: number
  ID: number
  isFinished: boolean
  isVoted: boolean
  OPTIONS: number
  QUESTIONS: Record<string, {
    ID: string
    ACTIVE: string
    TIMESTAMP_X: string
    VOTE_ID: string
    C_SORT: string
    COUNTER: string
    QUESTION: string
    QUESTION_TYPE: string
    IMAGE_ID: null
    DIAGRAM: string
    DIAGRAM_TYPE: string
    REQUIRED: string
    FIELD_TYPE: string
    FIELD_NAME: string
    IMAGE: null
    ANSWERS: Record<string, {
      ID: string
      ACTIVE: string
      TIMESTAMP_X: string
      QUESTION_ID: string
      C_SORT: string
      IMAGE_ID: null
      MESSAGE: string
      MESSAGE_TYPE: string
      COUNTER: string
      FIELD_TYPE: string
      FIELD_WIDTH: string
      FIELD_HEIGHT: string
      FIELD_PARAM: null
      COLOR: string
      REACTION: string
      '~FIELD_NAME': string
      FIELD_NAME: string
      MESSAGE_FIELD_NAME: string
      '~PERCENT': number
      PERCENT: number
    }>
  }>
  resultUrl: string
  signedAttachId: string
  userAnswerMap: Record<string, Record<string, {
    EVENT_ID: string
    EVENT_QUESTION_ID: string
    ANSWER_ID: string
    ID: string
    MESSAGE: string
  }>>
  VOTE_ID: number
}

/** Параметры vote.AttachedVote.download. */
export type iBXRestParamVoteAttachedVoteDownload = iBXRestParamVoteAttachedVoteGet

/** Результат vote.AttachedVote.get. */
export interface iBXRestVoteAttachedVoteGetResult {
  attach: {
    ID: number
    VOTE_ID: number
    COUNTER: number
    QUESTIONS: Record<string, unknown>
    ANONYMITY: number
    OPTIONS: number
    userAnswerMap: Record<string, unknown>
    canEdit: boolean
    canVote: boolean
    canRevote: boolean
    isVoted: boolean
    signedAttachId: string
    resultUrl: string
    downloadUrl: string
    entityId: number
    isFinished: boolean
  }
}

/** Параметры vote.AttachedVote.getAnswerVoted. */
export type iBXRestParamVoteAttachedVoteGetAnswerVoted = iBXRestParamVoteAttachedVoteGet & {
  answerId: number
  pageNavigation?: {
    pageSize?: number
    currentPage?: number
    [field: string]: unknown
  }
  userForMobileFormat?: boolean
}

/** Результат vote.AttachedVote.getAnswerVoted. */
export interface iBXRestVoteAttachedVoteGetAnswerVotedResult {
  items: {
    ID: number
    IMAGE: string
    NAME: string
    WORK_POSITION: string
  }[]
}

/** Параметры vote.AttachedVote.getMany. */
export interface iBXRestParamVoteAttachedVoteGetMany {
  moduleId: string
  entityType: string
  entityIds: number[]
}

/** Результат vote.AttachedVote.getMany. */
export interface iBXRestVoteAttachedVoteGetManyResult {
  items: iBXRestVoteAttachedvoteItems[]
}

/** Параметры vote.AttachedVote.getWithVoted. */
export type iBXRestParamVoteAttachedVoteGetWithVoted = iBXRestParamVoteAttachedVoteGet & {
  pageSize?: number
  userForMobileFormat?: boolean
}

/** Результат vote.AttachedVote.getWithVoted. */
export interface iBXRestVoteAttachedVoteGetWithVotedResult {
  attach: iBXRestVoteAttachedvoteItems
  voted: Record<string, {
    ID: number
    NAME: string
    IMAGE: string
    WORK_POSITION: string
  }[]>
}

/** Параметры vote.AttachedVote.recall. */
export type iBXRestParamVoteAttachedVoteRecall = iBXRestParamVoteAttachedVoteGet | { attachId: string }

/** Результат vote.AttachedVote.recall. */
export interface iBXRestVoteAttachedVoteRecallResult {
  attach: {
    ANONYMITY: number
    canEdit: boolean
    canRevote: boolean
    canVote: boolean
    COUNTER: number
    downloadUrl: string
    entityId: number
    ID: number
    isFinished: boolean
    isVoted: boolean
    OPTIONS: number
    QUESTIONS: Record<string, {
      ID: string
      ACTIVE: string
      TIMESTAMP_X: string
      VOTE_ID: string
      C_SORT: string
      COUNTER: number
      QUESTION: string
      QUESTION_TYPE: string
      IMAGE_ID: null
      DIAGRAM: string
      DIAGRAM_TYPE: string
      REQUIRED: string
      FIELD_TYPE: string
      FIELD_NAME: string
      IMAGE: null
      ANSWERS: Record<string, {
        ID: string
        ACTIVE: string
        TIMESTAMP_X: string
        QUESTION_ID: string
        C_SORT: string
        IMAGE_ID: null
        MESSAGE: string
        MESSAGE_TYPE: string
        COUNTER: number | string
        FIELD_TYPE: string
        FIELD_WIDTH: string
        FIELD_HEIGHT: string
        FIELD_PARAM: null
        COLOR: string
        REACTION: string
        '~FIELD_NAME': string
        FIELD_NAME: string
        MESSAGE_FIELD_NAME: string
        '~PERCENT': number
        PERCENT: number
      }>
    }>
    resultUrl: string
    signedAttachId: string
    userAnswerMap: unknown[]
    VOTE_ID: number
  }
}

/** Результат vote.AttachedVote.resume. */
export type iBXRestVoteAttachedVoteResumeResult = unknown[]

/** Параметры vote.AttachedVote.vote. */
export type iBXRestParamVoteAttachedVoteVote = iBXRestParamVoteAttachedVoteGet & {
  ballot: Record<string, (number | string)[]>
}

/** Результат vote.AttachedVote.vote. */
export interface iBXRestVoteAttachedVoteVoteResult {
  attach: {
    ANONYMITY: number
    canEdit: boolean
    canRevote: boolean
    canVote: boolean
    COUNTER: number
    downloadUrl: string
    entityId: number
    ID: number
    isFinished: boolean
    isVoted: boolean
    OPTIONS: number
    QUESTIONS: Record<string, {
      ID: string
      ACTIVE: string
      TIMESTAMP_X: string
      VOTE_ID: string
      C_SORT: string
      COUNTER: number
      QUESTION: string
      QUESTION_TYPE: string
      IMAGE_ID: null
      DIAGRAM: string
      DIAGRAM_TYPE: string
      REQUIRED: string
      FIELD_TYPE: string
      FIELD_NAME: string
      IMAGE: null
      ANSWERS: Record<string, {
        ID: string
        ACTIVE: string
        TIMESTAMP_X: string
        QUESTION_ID: string
        C_SORT: string
        IMAGE_ID: null
        MESSAGE: string
        MESSAGE_TYPE: string
        COUNTER: number | string
        FIELD_TYPE: string
        FIELD_WIDTH: string
        FIELD_HEIGHT: string
        FIELD_PARAM: null
        COLOR: string
        REACTION: string
        '~FIELD_NAME': string
        FIELD_NAME: string
        MESSAGE_FIELD_NAME: string
        '~PERCENT': number
        PERCENT: number
      }>
    }>
    resultUrl: string
    signedAttachId: string
    userAnswerMap: Record<string, Record<string, {
      EVENT_ID: string
      EVENT_QUESTION_ID: string
      ANSWER_ID: string
      ID: string
      MESSAGE: string
    }>>
    VOTE_ID: number
  }
}

