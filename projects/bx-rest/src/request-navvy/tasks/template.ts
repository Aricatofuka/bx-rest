import { Navvy } from '../../services/navvy'
import { iBXRestParamTasksTemplateFields, iBXRestParamTasksTemplateId, iBXRestParamTasksTemplateUpdate, iBXRestTasksObject } from '../../typification/rest/tasks'
import { $add, $delete, $fields, $get, $tasks, $template, $update } from '../../consts/part-name-methods'
import { BXRestNavvyTasksTemplateChecklist } from './template/checklist'

export class BXRestNavvyTasksTemplate {
  private readonly Navvy = Navvy.forCurrentContext()
  /**
   * Чек-листы шаблона задачи (`tasks.template.checklist.*`).
   */
  public readonly checklist = new BXRestNavvyTasksTemplateChecklist()

  /**
   * Добавляет шаблон задачи
   */
  add(param: iBXRestParamTasksTemplateFields) {
    return this.Navvy.simple<
      iBXRestTasksObject,
      iBXRestTasksObject,
      iBXRestParamTasksTemplateFields
    >([$tasks, $template, $add], param)
  }

  /**
   * Удаляет шаблон задачи
   */
  delete(param: iBXRestParamTasksTemplateId) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamTasksTemplateId>(
      [$tasks, $template, $delete], param
    )
  }

  /**
   * Возвращает описание полей шаблона задачи
   */
  fields() {
    return this.Navvy.simple<iBXRestTasksObject>([$tasks, $template, $fields])
  }

  /**
   * Возвращает шаблон задачи по идентификатору
   */
  get(param: iBXRestParamTasksTemplateId) {
    return this.Navvy.simple<
      iBXRestTasksObject,
      iBXRestTasksObject,
      iBXRestParamTasksTemplateId
    >([$tasks, $template, $get], param)
  }

  /**
   * Изменяет шаблон задачи
   */
  update(param: iBXRestParamTasksTemplateUpdate) {
    return this.Navvy.simple<
      iBXRestTasksObject,
      iBXRestTasksObject,
      iBXRestParamTasksTemplateUpdate
    >([$tasks, $template, $update], param)
  }
}

