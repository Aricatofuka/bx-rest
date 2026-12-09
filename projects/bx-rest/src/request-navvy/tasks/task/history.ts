import { Navvy } from '../../../services/navvy'
import { iBXRestParamTasksTaskId, iBXRestTasksObject } from '../../../typification/rest/tasks'
import { $history, $list, $task, $tasks } from '../../../consts/part-name-methods'

export class BXRestNavvyTasksTaskHistory  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает историю задачи
   */
  list(param: iBXRestParamTasksTaskId) {
    return this.Navvy.simple<iBXRestTasksObject, iBXRestTasksObject, iBXRestParamTasksTaskId>([$tasks, $task, $history, $list], param)
  }
}

