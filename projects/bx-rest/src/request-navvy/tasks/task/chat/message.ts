import { Navvy } from '../../../../services/navvy'
import { iBXRestTasksObject, iBXRestTasksParams } from '../../../../typification/rest/tasks'
import { $chat, $message, $send, $task, $tasks } from '../../../../consts/part-name-methods'
import { BXRestNavvyTasksTaskChatMessageField } from './message/field'

export class BXRestNavvyTasksTaskChatMessage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля сообщения чата задачи (`tasks.task.chat.message.field.*`).
   */
  public readonly field = new BXRestNavvyTasksTaskChatMessageField()

  /**
   * Отправляет сообщение в чат задачи
   */
  send(param: iBXRestTasksParams) {
    return this.Navvy.simpleV3<iBXRestTasksObject, iBXRestTasksObject, iBXRestTasksParams>([$tasks, $task, $chat, $message, $send], param)
  }
}

