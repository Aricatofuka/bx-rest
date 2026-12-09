import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleBasketItemAdd,
  iBXRestParamSaleBasketItemAddCatalogProduct,
  iBXRestParamSaleBasketItemList,
  iBXRestParamSaleBasketItemUpdate,
  iBXRestParamSaleBasketItemUpdateCatalogProduct,
  iBXRestSaleBasketItemAddCatalogProductResult,
  iBXRestSaleBasketItemAddResult,
  iBXRestSaleBasketItemGetFieldsResult,
  iBXRestSaleBasketItemGetResult,
  iBXRestSaleBasketItemListResult,
  iBXRestSaleBasketItemUpdateCatalogProductResult,
  iBXRestSaleBasketItemUpdateResult
} from '../../typification/rest/sale/basketitem'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $addCatalogProduct, $basketItem, $delete, $get, $getFieldsCatalogProduct, $getFieldsExact, $list, $sale, $update, $updateCatalogProduct } from '../../consts/part-name-methods'

export class BXRestNavvySaleBasketItem  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет элемент корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-add.html
   */
  public add(param: iBXRestParamSaleBasketItemAdd) {
    return this.Navvy.simple<
      iBXRestSaleBasketItemAddResult,
      iBXRestSaleBasketItemAddResult,
      iBXRestParamSaleBasketItemAdd
    >([$sale, $basketItem, $add], param)
  }
  /**
   * Добавляет в корзину товар из каталога
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-add-catalog-product.html
   */
  public addCatalogProduct(param: iBXRestParamSaleBasketItemAddCatalogProduct) {
    return this.Navvy.simple<
      iBXRestSaleBasketItemAddCatalogProductResult,
      iBXRestSaleBasketItemAddCatalogProductResult,
      iBXRestParamSaleBasketItemAddCatalogProduct
    >([$sale, $basketItem, $addCatalogProduct], param)
  }
  /**
   * Удаляет элемент корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $basketItem, $delete], param)
  }
  /**
   * Возвращает элемент корзины по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleBasketItemGetResult,
      iBXRestSaleBasketItemGetResult,
      iBXRestParamSaleGet
    >([$sale, $basketItem, $get], param)
  }
  /**
   * Возвращает описание полей элемента корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleBasketItemGetFieldsResult>([$sale, $basketItem, $getFieldsExact])
  }
  /**
   * Возвращает описание полей элемента корзины для товара каталога
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-get-catalog-product-fields.html
   */
  public getFieldsCatalogProduct() {
    return this.Navvy.simple<iBXRestSaleBasketItemGetFieldsResult>([$sale, $basketItem, $getFieldsCatalogProduct])
  }
  /**
   * Возвращает список элементов корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-list.html
   */
  public list(param: iBXRestParamSaleBasketItemList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleBasketItemListResult,
      iBXRestSaleBasketItemListResult,
      iBXRestParamSaleBasketItemList
    >([$sale, $basketItem, $list], param, 'basketItems')
  }
  /**
   * Обновляет элемент корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-update.html
   */
  public update(param: iBXRestParamSaleBasketItemUpdate) {
    return this.Navvy.simple<
      iBXRestSaleBasketItemUpdateResult,
      iBXRestSaleBasketItemUpdateResult,
      iBXRestParamSaleBasketItemUpdate
    >([$sale, $basketItem, $update], param)
  }
  /**
   * Обновляет элемент корзины для товара каталога
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-item/sale-basket-item-update-catalog-product.html
   */
  public updateCatalogProduct(param: iBXRestParamSaleBasketItemUpdateCatalogProduct) {
    return this.Navvy.simple<
      iBXRestSaleBasketItemUpdateCatalogProductResult,
      iBXRestSaleBasketItemUpdateCatalogProductResult,
      iBXRestParamSaleBasketItemUpdateCatalogProduct
    >([
    $sale, $basketItem, $updateCatalogProduct
  ], param)
  }
}

