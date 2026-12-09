import { Navvy } from '../../services/navvy'
import type {
  iBXRestEntityItemGetResult,
  iBXRestParamEntityItemAdd,
  iBXRestParamEntityItemDelete,
  iBXRestParamEntityItemUpdate
} from '../../typification/rest/entity/item'
import { iBXRestParamEntityItemGet } from '../../typification/rest/entity'
import { $add, $delete, $entity, $get, $item, $update } from '../../consts/part-name-methods'
import { BXRestNavvyEntityItemProperty } from './item/property'

export class BXRestNavvyEntityItem  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Дополнительные свойства элементов хранилища (`entity.item.property.*`).
   */
  public readonly property = new BXRestNavvyEntityItemProperty()

  /**
   * Добавляет элемент хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/entity-item-add.html
   */
  add(param: iBXRestParamEntityItemAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamEntityItemAdd
    >([$entity, $item, $add], param)
  }

  /**
   * Удаляет элемент хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/entity-item-delete.html
   */
  delete(param: iBXRestParamEntityItemDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityItemDelete>([$entity, $item, $delete], param)
  }

  /**
   * Возвращает список элементов хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/entity-item-get.html
   */
  get(param: iBXRestParamEntityItemGet) {
    return this.Navvy.simple<
      iBXRestEntityItemGetResult,
      iBXRestEntityItemGetResult,
      iBXRestParamEntityItemGet
    >([$entity, $item, $get], param)
  }

  /**
   * Изменяет элемент хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/entity-item-update.html
   */
  update(param: iBXRestParamEntityItemUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityItemUpdate>([$entity, $item, $update], param)
  }
}
