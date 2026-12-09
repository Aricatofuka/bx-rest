import { Navvy } from '../../services/navvy'
import type {
  iBXRestEntitySectionGetResult,
  iBXRestParamEntitySectionAdd,
  iBXRestParamEntitySectionDelete,
  iBXRestParamEntitySectionUpdate
} from '../../typification/rest/entity/section'
import { iBXRestParamEntitySectionGet } from '../../typification/rest/entity'
import { $add, $delete, $entity, $get, $section, $update } from '../../consts/part-name-methods'

export class BXRestNavvyEntitySection  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет раздел хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/sections/entity-section-add.html
   */
  add(param: iBXRestParamEntitySectionAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamEntitySectionAdd
    >([$entity, $section, $add], param)
  }

  /**
   * Удаляет раздел хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/sections/entity-section-delete.html
   */
  delete(param: iBXRestParamEntitySectionDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntitySectionDelete>([$entity, $section, $delete], param)
  }

  /**
   * Возвращает список разделов хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/sections/entity-section-get.html
   */
  get(param: iBXRestParamEntitySectionGet) {
    return this.Navvy.simple<
      iBXRestEntitySectionGetResult,
      iBXRestEntitySectionGetResult,
      iBXRestParamEntitySectionGet
    >([$entity, $section, $get], param)
  }

  /**
   * Изменяет раздел хранилища
   * @see https://apidocs.bitrix24.ru/api-reference/entity/sections/entity-section-update.html
   */
  update(param: iBXRestParamEntitySectionUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamEntitySectionUpdate>([$entity, $section, $update], param)
  }
}
