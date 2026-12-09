import { Navvy } from '../../../services/navvy'
import type {
  iBXRestEntityItemPropertyGetResult,
  iBXRestParamEntityItemPropertyAdd,
  iBXRestParamEntityItemPropertyDelete,
  iBXRestParamEntityItemPropertyUpdate
} from '../../../typification/rest/entity/item/property'
import { iBXRestParamEntityItemPropertyGet } from '../../../typification/rest/entity'
import { $add, $delete, $entity, $get, $item, $property, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyEntityItemProperty  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет дополнительное свойство элементов
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/properties/entity-item-property-add.html
   */
  add(param: iBXRestParamEntityItemPropertyAdd) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityItemPropertyAdd>([$entity, $item, $property, $add], param)
  }

  /**
   * Удаляет дополнительное свойство элементов
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/properties/entity-item-property-delete.html
   */
  delete(param: iBXRestParamEntityItemPropertyDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityItemPropertyDelete>([$entity, $item, $property, $delete], param)
  }

  /**
   * Возвращает список дополнительных свойств элементов
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/properties/entity-item-property-get.html
   */
  get(param: iBXRestParamEntityItemPropertyGet) {
    return this.Navvy.simple<
      iBXRestEntityItemPropertyGetResult,
      iBXRestEntityItemPropertyGetResult,
      iBXRestParamEntityItemPropertyGet
    >([$entity, $item, $property, $get], param)
  }

  /**
   * Изменяет дополнительное свойство элементов
   * @see https://apidocs.bitrix24.ru/api-reference/entity/items/properties/entity-item-property-update.html
   */
  update(param: iBXRestParamEntityItemPropertyUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntityItemPropertyUpdate>([$entity, $item, $property, $update], param)
  }
}
