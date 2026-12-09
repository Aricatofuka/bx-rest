import { Navvy } from '../../services/navvy'
import type {
  iBXRestEntityGetResult,
  iBXRestEntityRightsResult,
  iBXRestParamEntityAdd,
  iBXRestParamEntityDelete,
  iBXRestParamEntityGet,
  iBXRestParamEntityRights,
  iBXRestParamEntityUpdate
} from '../../typification/rest/entity/index'
import { $add, $delete, $entity, $get, $rights, $update } from '../../consts/part-name-methods'
import { BXRestNavvyEntityItem } from './item'
import { BXRestNavvyEntitySection } from './section'

export class BXRestNavvyEntity  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Элементы хранилища данных (`entity.item.*`).
   */
  public readonly item = new BXRestNavvyEntityItem()
  /**
   * Разделы хранилища данных (`entity.section.*`).
   */
  public readonly section = new BXRestNavvyEntitySection()

  /**
   * Создаёт хранилище данных
   * @see https://apidocs.bitrix24.ru/api-reference/entity/entities/entity-add.html
   */
  add(param: iBXRestParamEntityAdd) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityAdd>([$entity, $add], param)
  }

  /**
   * Удаляет хранилище
   * @see https://apidocs.bitrix24.ru/api-reference/entity/entities/entity-delete.html
   */
  delete(param: iBXRestParamEntityDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityDelete>([$entity, $delete], param)
  }

  /**
   * Возвращает параметры хранилища или список всех хранилищ приложения
   * @see https://apidocs.bitrix24.ru/api-reference/entity/entities/entity-get.html
   */
  get(param: iBXRestParamEntityGet = {}) {
    return this.Navvy.simple<
      iBXRestEntityGetResult,
      iBXRestEntityGetResult,
      iBXRestParamEntityGet
    >([$entity, $get], param)
  }

  /**
   * Возвращает или изменяет права доступа к хранилищу
   * @see https://apidocs.bitrix24.ru/api-reference/entity/entities/entity-rights.html
   */
  rights(param: iBXRestParamEntityRights) {
    return this.Navvy.simple<
      iBXRestEntityRightsResult,
      iBXRestEntityRightsResult,
      iBXRestParamEntityRights
    >([$entity, $rights], param)
  }

  /**
   * Изменяет параметры хранилища данных
   * @see https://apidocs.bitrix24.ru/api-reference/entity/entities/entity-update.html
   */
  update(param: iBXRestParamEntityUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityUpdate>([$entity, $update], param)
  }
}

