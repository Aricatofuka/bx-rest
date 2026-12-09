import { Navvy } from '../../../services/navvy'
import { BXRestMapTasksTaskResult } from '../../../map/tasks/task/result'
import {
  iBXRestParamTasksTaskResultList, iBXParamRestTasksTaskResultAdd, iBXRestTasksTaskResult,
  iBXRestTasksTaskResultHttp,
  iBXRestTasksObject,
  iBXRestTasksParams
} from '../../../typification/rest/tasks'
import { $add, $addFromComment, $addfromchatmessage, $delete, $deleteFromComment, $list, $result, $task, $tasks, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyTasksTaskResult {

  url = {
    /**
     *  Просмотр списка результатов к задаче
     */
    list: [$tasks, $task, $result, $list],
    /**
     * Создание результата задачи из комментария
     */
    addFromComment: [$tasks, $task, $result, $addFromComment],
    /**
     * Удаление результата задачи по комментарию из которого он был создан
     */
    deleteFromComment: [$tasks, $task, $result, $deleteFromComment],
  }

  private Navvy = Navvy.forCurrentContext()

  /**
   * Удаляет комментарий из результата задачи
   */
  deleteFromComment(commentID: { commentId: number }) {
    return this.Navvy.simple<null, null, { commentId: number }>(
      this.url.deleteFromComment,
      commentID,
    )
  }

  /**
   * Добавляет комментарий в результат задачи
   */
  addFromComment(param: iBXParamRestTasksTaskResultAdd) {
    return this.Navvy.simple<iBXRestTasksTaskResultHttp, iBXRestTasksTaskResult, iBXParamRestTasksTaskResultAdd>(
      this.url.addFromComment,
      param,
      BXRestMapTasksTaskResult.addFromComment
    )
  }

  /**
   * Возвращает список результатов задачи
   */
  list(param: iBXRestParamTasksTaskResultList) {
    return this.Navvy.pagNav<iBXRestTasksTaskResultHttp, iBXRestTasksTaskResult, iBXRestParamTasksTaskResultList>(
      this.url.list,
      param,
      BXRestMapTasksTaskResult.list
    )
  }

  /**
   * Добавляет результат к задаче
   */
  add(param: iBXRestTasksParams) {
    return this.Navvy.simpleV3<iBXRestTasksObject, iBXRestTasksObject, iBXRestTasksParams>([$tasks, $task, $result, $add], param)
  }

  /**
   * Создаёт результат задачи из сообщения чата
   */
  addFromChatMessage(param: iBXRestTasksParams) {
    return this.Navvy.simpleV3<iBXRestTasksObject, iBXRestTasksObject, iBXRestTasksParams>([$tasks, $task, $result, $addfromchatmessage], param)
  }

  /**
   * Удаляет результат задачи
   */
  delete(param: iBXRestTasksParams) {
    return this.Navvy.simpleV3<iBXRestTasksObject, iBXRestTasksObject, iBXRestTasksParams>([$tasks, $task, $result, $delete], param)
  }

  /**
   * Обновляет текст результата задачи
   */
  update(param: iBXRestTasksParams) {
    return this.Navvy.simpleV3<iBXRestTasksObject, iBXRestTasksObject, iBXRestTasksParams>([$tasks, $task, $result, $update], param)
  }
}
