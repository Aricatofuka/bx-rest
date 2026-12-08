/** Параметры imconnector.connector.data.set. */
export interface iBXRestParamImconnectorConnectorDataSet {
  CONNECTOR: string
  LINE: number
  DATA: {
    ID?: string
    URL?: string
    URL_IM?: string
    NAME?: string
  }
}
