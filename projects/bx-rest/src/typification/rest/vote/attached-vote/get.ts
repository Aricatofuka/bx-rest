/** Голосование можно указать по ID, по связанному объекту или по подписанному ID. */
export type iBXRestParamVoteAttachedVoteGet =
  | { attachId: number }
  | { moduleId: string; entityType: string; entityId: number }
  | { signedAttachId: string }
