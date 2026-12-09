import { Navvy } from '../../services/navvy'
import type {
  iBXRestBiconnectorConnectorAddResult,
  iBXRestBiconnectorConnectorDeleteResult,
  iBXRestBiconnectorConnectorFieldsResult,
  iBXRestBiconnectorConnectorGetResult,
  iBXRestBiconnectorConnectorListResult,
  iBXRestParamBiconnectorConnectorAdd,
  iBXRestParamBiconnectorConnectorDelete,
  iBXRestParamBiconnectorConnectorList,
  iBXRestParamBiconnectorConnectorUpdate
} from '../../typification/rest/biconnector/connector'
import { $add, $biconnector, $connector, $delete, $fields, $get, $list, $update } from '../../consts/part-name-methods'
import { pageNumberNav } from '../../services/navvy/sequential-navs'
import { PAGE_SIZE } from '../../consts/page-size'

export class BXRestNavvyBiConnectorConnector {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет новый коннектор
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/connector/biconnector-connector-add.html
   */
  add(param: iBXRestParamBiconnectorConnectorAdd) {
    return this.Navvy.simple<
      iBXRestBiconnectorConnectorAddResult,
      iBXRestBiconnectorConnectorAddResult,
      iBXRestParamBiconnectorConnectorAdd
    >([$biconnector, $connector, $add], param)
  }

  /**
   * Удаляет коннектор
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/connector/biconnector-connector-delete.html
   */
  delete(param: iBXRestParamBiconnectorConnectorDelete) {
    return this.Navvy.simple<
      iBXRestBiconnectorConnectorDeleteResult,
      iBXRestBiconnectorConnectorDeleteResult,
      iBXRestParamBiconnectorConnectorDelete
    >(
      [$biconnector, $connector, $delete],
      param
    )
  }

  /**
   * Возвращает описание полей коннектора
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/connector/biconnector-connector-fields.html
   */
  fields() {
    return this.Navvy.simple<iBXRestBiconnectorConnectorFieldsResult>([$biconnector, $connector, $fields])
  }

  /**
   * Возвращает информацию о коннекторе
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/connector/biconnector-connector-get.html
   */
  get(param: iBXRestParamBiconnectorConnectorDelete) {
    return this.Navvy.simple<
      iBXRestBiconnectorConnectorGetResult,
      iBXRestBiconnectorConnectorGetResult,
      iBXRestParamBiconnectorConnectorDelete
    >([$biconnector, $connector, $get], param)
  }

  /**
   * Возвращает список доступных коннекторов
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/connector/biconnector-connector-list.html
   */
  list(param: iBXRestParamBiconnectorConnectorList = {}) {
    return this.Navvy.pagNavSequential<
      iBXRestBiconnectorConnectorListResult,
      iBXRestBiconnectorConnectorListResult,
      iBXRestParamBiconnectorConnectorList
    >([$biconnector, $connector, $list], param, pageNumberNav(PAGE_SIZE))
  }

  /**
   * Обновляет существующий коннектор
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/connector/biconnector-connector-update.html
   */
  update(param: iBXRestParamBiconnectorConnectorUpdate) {
    return this.Navvy.simple<
      iBXRestBiconnectorConnectorDeleteResult,
      iBXRestBiconnectorConnectorDeleteResult,
      iBXRestParamBiconnectorConnectorUpdate
    >(
      [$biconnector, $connector, $update],
      param
    )
  }
}

