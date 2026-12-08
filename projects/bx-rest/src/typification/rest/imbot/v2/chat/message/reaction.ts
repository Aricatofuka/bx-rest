export type iBXRestImbotV2ChatReaction =
  | 'like'
  | 'dislike'
  | 'faceWithTearsOfJoy'
  | 'redHeart'
  | 'neutralFace'
  | 'fire'
  | 'cry'
  | 'slightlySmilingFace'
  | 'winkingFace'
  | 'laugh'
  | 'kiss'
  | 'wonder'
  | 'slightlyFrowningFace'
  | 'loudlyCryingFace'
  | 'faceWithStuckOutTongue'
  | 'faceWithStuckOutTongueAndWinkingEye'
  | 'smilingFaceWithSunglasses'
  | 'confusedFace'
  | 'flushedFace'
  | 'thinkingFace'
  | 'angry'
  | 'smilingFaceWithHorns'
  | 'faceWithThermometer'
  | 'facepalm'
  | 'poo'
  | 'flexedBiceps'
  | 'clappingHands'
  | 'raisedHand'
  | 'smilingFaceWithHeartEyes'
  | 'smilingFaceWithHearts'
  | 'pleadingFace'
  | 'relievedFace'
  | 'foldedHands'
  | 'okHand'
  | 'signHorns'
  | 'loveYouGesture'
  | 'clownFace'
  | 'partyingFace'
  | 'questionMark'
  | 'exclamationMark'
  | 'lightBulb'
  | 'bomb'
  | 'sleepingSymbol'
  | 'crossMark'
  | 'whiteHeavyCheckMark'
  | 'eyes'
  | 'handshake'
  | 'hundredPoints'

/** Параметры imbot.v2.Chat.message.reaction.add. */
export interface iBXRestParamImbotV2ChatMessageReactionAdd {
  botId: number
  botToken?: string
  messageId: number
  reaction: iBXRestImbotV2ChatReaction
}

/** Результат imbot.v2.Chat.message.reaction.add. */
export interface iBXRestImbotV2ChatMessageReactionAddResult {
  result: boolean
}

/** Параметры imbot.v2.Chat.message.reaction.delete. */
export interface iBXRestParamImbotV2ChatMessageReactionDelete {
  botId: number
  botToken?: string
  messageId: number
  reaction: string
}
