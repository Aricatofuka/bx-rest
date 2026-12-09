import { iBXRestParamElapseditemGet } from '../../../typification/rest/task'
import { Navvy } from '../../../services/navvy'
import { BXRestMapTaskElapsedItem } from '../../../map/task/elapseditem'
import { $elapseditem, $getlist, $task } from '../../../consts/part-name-methods'
import { PAGE_SIZE } from '../../../consts/page-size'

export class BXRestNavvyDelegateElapsedItem {

  private Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список записей о затраченном времени по задаче
   */
  getList(
    param: iBXRestParamElapseditemGet = {}
  ) {
    if (param) {
      if (!param.TASKID && !param.SELECT) {
        param.SELECT = ['*']
      }
      if (!param.TASKID && !param.PARAMS) {
        param.PARAMS = {
          NAV_PARAMS: {
            nPageSize: PAGE_SIZE,
            iNumPage: 1
          }
        }
      }
    }
    return this.Navvy.alterPagNav(
      [$task, $elapseditem, $getlist],
      param,
      BXRestMapTaskElapsedItem.getList
    )
  }

}
