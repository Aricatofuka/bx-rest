import { Navvy } from '../../services/navvy'
import type {
  iBXRestBiconnectorSourceAddResult,
  iBXRestBiconnectorSourceDeleteResult,
  iBXRestBiconnectorSourceFieldsResult,
  iBXRestBiconnectorSourceGetResult,
  iBXRestBiconnectorSourceListResult,
  iBXRestParamBiconnectorSourceAdd,
  iBXRestParamBiconnectorSourceDelete,
  iBXRestParamBiconnectorSourceList,
  iBXRestParamBiconnectorSourceUpdate
} from '../../typification/rest/biconnector/source'
import { $add, $biconnector, $delete, $fields, $get, $list, $source, $update } from '../../consts/part-name-methods'
import { pageNumberNav } from '../../services/navvy/sequential-navs'
import { PAGE_SIZE } from '../../consts/page-size'

export class BXRestNavvyBiConnectorSource {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет новый источник
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/source/biconnector-source-add.html
   */
  add(param: iBXRestParamBiconnectorSourceAdd) {
    return this.Navvy.simple<
      iBXRestBiconnectorSourceAddResult,
      iBXRestBiconnectorSourceAddResult,
      iBXRestParamBiconnectorSourceAdd
    >([$biconnector, $source, $add], param)
  }

  /**
   * Удаляет источник
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/source/biconnector-source-delete.html
   */
  delete(param: iBXRestParamBiconnectorSourceDelete) {
    return this.Navvy.simple<
      iBXRestBiconnectorSourceDeleteResult,
      iBXRestBiconnectorSourceDeleteResult,
      iBXRestParamBiconnectorSourceDelete
    >(
      [$biconnector, $source, $delete],
      param
    )
  }

  /**
   * Возвращает описание полей источника
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/source/biconnector-source-fields.html
   */
  fields() {
    return this.Navvy.simple<iBXRestBiconnectorSourceFieldsResult>([$biconnector, $source, $fields])
  }

  /**
   * Возвращает информацию об источнике
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/source/biconnector-source-get.html
   */
  get(param: iBXRestParamBiconnectorSourceDelete) {
    return this.Navvy.simple<
      iBXRestBiconnectorSourceGetResult,
      iBXRestBiconnectorSourceGetResult,
      iBXRestParamBiconnectorSourceDelete
    >([$biconnector, $source, $get], param)
  }

  /**
   * Возвращает список доступных источников
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/source/biconnector-source-list.html
   */
  list(param: iBXRestParamBiconnectorSourceList = {}) {
    return this.Navvy.pagNavSequential<
      iBXRestBiconnectorSourceListResult,
      iBXRestBiconnectorSourceListResult,
      iBXRestParamBiconnectorSourceList
    >([$biconnector, $source, $list], param, pageNumberNav(PAGE_SIZE))
  }

  /**
   * Обновляет существующий источник
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/source/biconnector-source-update.html
   */
  update(param: iBXRestParamBiconnectorSourceUpdate) {
    return this.Navvy.simple<
      iBXRestBiconnectorSourceDeleteResult,
      iBXRestBiconnectorSourceDeleteResult,
      iBXRestParamBiconnectorSourceUpdate
    >(
      [$biconnector, $source, $update],
      param
    )
  }
}

