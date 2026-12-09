import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamVoteAttachedVoteDownload,
  iBXRestParamVoteAttachedVoteGetAnswerVoted,
  iBXRestParamVoteAttachedVoteGetMany,
  iBXRestParamVoteAttachedVoteGetWithVoted,
  iBXRestParamVoteAttachedVoteRecall,
  iBXRestParamVoteAttachedVoteVote,
  iBXRestVoteAttachedVoteGetAnswerVotedResult,
  iBXRestVoteAttachedVoteGetManyResult,
  iBXRestVoteAttachedVoteGetResult,
  iBXRestVoteAttachedVoteGetWithVotedResult,
  iBXRestVoteAttachedVoteRecallResult,
  iBXRestVoteAttachedVoteResumeResult,
  iBXRestVoteAttachedVoteVoteResult
} from '../../typification/rest/vote/attachedvote'
import { iBXRestParamVoteAttachedVoteGet } from '../../typification/rest/vote/attached-vote/get'
import { $AttachedVote, $download, $get, $getAnswerVoted, $getMany, $getWithVoted, $recall, $resume, $stop, $vote } from '../../consts/part-name-methods'

export class BXRestNavvyVoteAttachedVote {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Скачивает отчёт по голосованию
   * Успешный HTTP-ответ содержит файл без JSON-поля result.
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.download.html
   */
  download(param: iBXRestParamVoteAttachedVoteDownload) {
    return this.Navvy.simple<
      never,
      never,
      iBXRestParamVoteAttachedVoteDownload
    >([$vote, $AttachedVote, $download], param)
  }

  /**
   * Возвращает данные прикреплённого голосования
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.get.html
   */
  get(param: iBXRestParamVoteAttachedVoteGet) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteGetResult,
      iBXRestVoteAttachedVoteGetResult,
      iBXRestParamVoteAttachedVoteGet
    >([$vote, $AttachedVote, $get], param)
  }

  /**
   * Возвращает список проголосовавших за ответ
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.getAnswerVoted.html
   */
  getAnswerVoted(param: iBXRestParamVoteAttachedVoteGetAnswerVoted) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteGetAnswerVotedResult,
      iBXRestVoteAttachedVoteGetAnswerVotedResult,
      iBXRestParamVoteAttachedVoteGetAnswerVoted
    >([$vote, $AttachedVote, $getAnswerVoted], param)
  }

  /**
   * Возвращает несколько голосований
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.getMany.html
   */
  getMany(param: iBXRestParamVoteAttachedVoteGetMany) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteGetManyResult,
      iBXRestVoteAttachedVoteGetManyResult,
      iBXRestParamVoteAttachedVoteGetMany
    >([$vote, $AttachedVote, $getMany], param)
  }

  /**
   * Возвращает данные голосования вместе со списком проголосовавших
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.getWithVoted.html
   */
  getWithVoted(param: iBXRestParamVoteAttachedVoteGetWithVoted) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteGetWithVotedResult,
      iBXRestVoteAttachedVoteGetWithVotedResult,
      iBXRestParamVoteAttachedVoteGetWithVoted
    >([$vote, $AttachedVote, $getWithVoted], param)
  }

  /**
   * Отзывает голос
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.recall.html
   */
  recall(param: iBXRestParamVoteAttachedVoteRecall) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteRecallResult,
      iBXRestVoteAttachedVoteRecallResult,
      iBXRestParamVoteAttachedVoteRecall
    >([$vote, $AttachedVote, $recall], param)
  }

  /**
   * Возобновляет голосование
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.resume.html
   */
  resume(param: iBXRestParamVoteAttachedVoteDownload) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteResumeResult,
      iBXRestVoteAttachedVoteResumeResult,
      iBXRestParamVoteAttachedVoteDownload
    >([$vote, $AttachedVote, $resume], param)
  }

  /**
   * Останавливает голосование
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.stop.html
   */
  stop(param: iBXRestParamVoteAttachedVoteDownload) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteResumeResult,
      iBXRestVoteAttachedVoteResumeResult,
      iBXRestParamVoteAttachedVoteDownload
    >([$vote, $AttachedVote, $stop], param)
  }

  /**
   * Голосует в прикреплённом голосовании
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.attachedvote.vote.html
   */
  vote(param: iBXRestParamVoteAttachedVoteVote) {
    return this.Navvy.simple<
      iBXRestVoteAttachedVoteVoteResult,
      iBXRestVoteAttachedVoteVoteResult,
      iBXRestParamVoteAttachedVoteVote
    >([$vote, $AttachedVote, $vote], param)
  }
}

