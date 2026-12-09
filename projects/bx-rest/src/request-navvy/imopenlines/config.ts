import { Navvy } from '../../services/navvy'
import type {
  iBXRestImopenlinesConfigGetResult,
  iBXRestParamImopenlinesConfigAdd,
  iBXRestParamImopenlinesConfigDelete,
  iBXRestParamImopenlinesConfigGet,
  iBXRestParamImopenlinesConfigUpdate
} from '../../typification/rest/imopenlines/config'
import { $add, $config, $delete, $get, $imopenlines, $update } from '../../consts/part-name-methods'
import { BXRestNavvyImOpenLinesConfigList } from './config/list'
import { BXRestNavvyImOpenLinesConfigPath } from './config/path'

export class BXRestNavvyImOpenLinesConfig  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Список открытых линий (`imopenlines.config.list.*`).
   */
  public readonly list = new BXRestNavvyImOpenLinesConfigList()
  /**
   * Публичная страница открытых линий (`imopenlines.config.path.*`).
   */
  public readonly path = new BXRestNavvyImOpenLinesConfigPath()

  /**
   * Добавляет новую открытую линию
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-config-add.html
   */
  add(param: iBXRestParamImopenlinesConfigAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamImopenlinesConfigAdd
    >([$imopenlines, $config, $add], param)
  }

  /**
   * Удаляет открытую линию
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-config-delete.html
   */
  delete(param: iBXRestParamImopenlinesConfigDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesConfigDelete
    >([$imopenlines, $config, $delete], param)
  }

  /**
   * Возвращает открытую линию по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-config-get.html
   */
  get(param: iBXRestParamImopenlinesConfigGet) {
    return this.Navvy.simple<
      iBXRestImopenlinesConfigGetResult,
      iBXRestImopenlinesConfigGetResult,
      iBXRestParamImopenlinesConfigGet
    >([$imopenlines, $config, $get], param)
  }

  /**
   * Изменяет настройки открытой линии
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-config-update.html
   */
  update(param: iBXRestParamImopenlinesConfigUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesConfigUpdate
    >([$imopenlines, $config, $update], param)
  }
}

