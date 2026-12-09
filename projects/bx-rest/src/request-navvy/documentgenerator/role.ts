import { Navvy } from '../../services/navvy'
import type {
  iBXRestDocumentgeneratorRoleAddResult,
  iBXRestDocumentgeneratorRoleListResult,
  iBXRestParamDocumentgeneratorRoleAdd,
  iBXRestParamDocumentgeneratorRoleDelete,
  iBXRestParamDocumentgeneratorRoleFillaccesses,
  iBXRestParamDocumentgeneratorRoleUpdate
} from '../../typification/rest/documentgenerator/role'
import type { iBXRestPagination } from '../../typification/rest/base/api-pagination-bx'
import { $add, $delete, $documentgenerator, $fillaccesses, $get, $list, $role, $update } from '../../consts/part-name-methods'

export class BXRestNavvyDocumentGeneratorRole  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет роль и возвращает её данные вместе с правами
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/role/document-generator-role-add.html
   */
  add(param: iBXRestParamDocumentgeneratorRoleAdd) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorRoleAddResult,
      iBXRestDocumentgeneratorRoleAddResult,
      iBXRestParamDocumentgeneratorRoleAdd
    >([$documentgenerator, $role, $add], param)
  }

  /**
   * Удаляет роль по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/role/document-generator-role-delete.html
   */
  delete(param: iBXRestParamDocumentgeneratorRoleDelete) {
    return this.Navvy.simple<
      null,
      null,
      iBXRestParamDocumentgeneratorRoleDelete
    >([$documentgenerator, $role, $delete], param)
  }

  /**
   * Полностью перезаписывает привязки роли к кодам доступа
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/role/document-generator-role-fill-accesses.html
   */
  fillAccesses(param: iBXRestParamDocumentgeneratorRoleFillaccesses) {
    return this.Navvy.simple<
      null,
      null,
      iBXRestParamDocumentgeneratorRoleFillaccesses
    >([$documentgenerator, $role, $fillaccesses], param)
  }

  /**
   * Возвращает роль по идентификатору вместе с правами
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/role/document-generator-role-get.html
   */
  get(param: iBXRestParamDocumentgeneratorRoleDelete) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorRoleAddResult,
      iBXRestDocumentgeneratorRoleAddResult,
      iBXRestParamDocumentgeneratorRoleDelete
    >([$documentgenerator, $role, $get], param)
  }

  /**
   * Возвращает список ролей без детального состава прав
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/role/document-generator-role-list.html
   */
  list(param: iBXRestPagination = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestDocumentgeneratorRoleListResult,
      iBXRestDocumentgeneratorRoleListResult,
      iBXRestPagination
    >([$documentgenerator, $role, $list], param, 'roles')
  }

  /**
   * Обновляет роль и возвращает актуальные данные
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/role/document-generator-role-update.html
   */
  update(param: iBXRestParamDocumentgeneratorRoleUpdate) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorRoleAddResult,
      iBXRestDocumentgeneratorRoleAddResult,
      iBXRestParamDocumentgeneratorRoleUpdate
    >([$documentgenerator, $role, $update], param)
  }
}

