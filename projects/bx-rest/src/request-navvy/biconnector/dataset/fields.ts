import { Navvy } from '../../../services/navvy'
import type {
  iBXRestBiconnectorDatasetFieldsUpdateResult,
  iBXRestParamBiconnectorDatasetFieldsUpdate
} from '../../../typification/rest/biconnector/dataset/fields'
import { $biconnector, $dataset, $fields, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyBiConnectorDatasetFields {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * @see https://apidocs.bitrix24.ru/api-reference/biconnector/dataset/biconnector-dataset-fields-update.html
   */
  public readonly update = (param: iBXRestParamBiconnectorDatasetFieldsUpdate) =>
    this.Navvy.simple<
      iBXRestBiconnectorDatasetFieldsUpdateResult,
      iBXRestBiconnectorDatasetFieldsUpdateResult,
      iBXRestParamBiconnectorDatasetFieldsUpdate
    >(
      [$biconnector, $dataset, $fields, $update],
      param
    )
}

