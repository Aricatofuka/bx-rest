import { Navvy } from '../../services/navvy'
import type {
  iBXRestBiconnectorDatasetAddResult,
  iBXRestBiconnectorDatasetDeleteResult,
  iBXRestBiconnectorDatasetFieldsResult,
  iBXRestBiconnectorDatasetGetResult,
  iBXRestBiconnectorDatasetListResult,
  iBXRestParamBiconnectorDatasetAdd,
  iBXRestParamBiconnectorDatasetDelete,
  iBXRestParamBiconnectorDatasetList,
  iBXRestParamBiconnectorDatasetUpdate
} from '../../typification/rest/biconnector/dataset'
import { $add, $biconnector, $dataset, $delete, $fields, $get, $list, $update } from '../../consts/part-name-methods'
import { pageNumberNav } from '../../services/navvy/sequential-navs'
import { PAGE_SIZE } from '../../consts/page-size'
import { BXRestNavvyBiConnectorDatasetFields } from './dataset/fields'

export class BXRestNavvyBiConnectorDataset {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-fields.html
   */
  public readonly fields = Object.assign(
    () => this.Navvy.simple<iBXRestBiconnectorDatasetFieldsResult>([$biconnector, $dataset, $fields]),
    new BXRestNavvyBiConnectorDatasetFields()
  )

  /**
   * Добавляет новый датасет
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-add.html
   */
  add(param: iBXRestParamBiconnectorDatasetAdd) {
    return this.Navvy.simple<
      iBXRestBiconnectorDatasetAddResult,
      iBXRestBiconnectorDatasetAddResult,
      iBXRestParamBiconnectorDatasetAdd
    >([$biconnector, $dataset, $add], param)
  }

  /**
   * Удаляет датасет
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-delete.html
   */
  delete(param: iBXRestParamBiconnectorDatasetDelete) {
    return this.Navvy.simple<
      iBXRestBiconnectorDatasetDeleteResult,
      iBXRestBiconnectorDatasetDeleteResult,
      iBXRestParamBiconnectorDatasetDelete
    >(
      [$biconnector, $dataset, $delete],
      param
    )
  }

  /**
   * Возвращает информацию о датасете
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-get.html
   */
  get(param: iBXRestParamBiconnectorDatasetDelete) {
    return this.Navvy.simple<
      iBXRestBiconnectorDatasetGetResult,
      iBXRestBiconnectorDatasetGetResult,
      iBXRestParamBiconnectorDatasetDelete
    >([$biconnector, $dataset, $get], param)
  }

  /**
   * Возвращает список доступных датасетов
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-list.html
   */
  list(param: iBXRestParamBiconnectorDatasetList = {}) {
    return this.Navvy.pagNavSequential<
      iBXRestBiconnectorDatasetListResult,
      iBXRestBiconnectorDatasetListResult,
      iBXRestParamBiconnectorDatasetList
    >([$biconnector, $dataset, $list], param, pageNumberNav(PAGE_SIZE))
  }

  /**
   * Обновляет существующий датасет
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-update.html
   */
  update(param: iBXRestParamBiconnectorDatasetUpdate) {
    return this.Navvy.simple<
      iBXRestBiconnectorDatasetDeleteResult,
      iBXRestBiconnectorDatasetDeleteResult,
      iBXRestParamBiconnectorDatasetUpdate
    >(
      [$biconnector, $dataset, $update],
      param
    )
  }
}

