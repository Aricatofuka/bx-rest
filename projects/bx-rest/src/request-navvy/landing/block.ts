import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingBlockGetByIdResult,
  iBXRestLandingBlockGetContentFromRepositoryResult,
  iBXRestLandingBlockGetContentResult,
  iBXRestLandingBlockGetListResult,
  iBXRestLandingBlockGetManifestFileResult,
  iBXRestLandingBlockGetManifestResult,
  iBXRestLandingBlockGetRepositoryResult,
  iBXRestLandingBlockUpdateContentResult,
  iBXRestLandingBlockUploadFileResult,
  iBXRestParamLandingBlockAddCard,
  iBXRestParamLandingBlockChangeAnchor,
  iBXRestParamLandingBlockChangeNodeName,
  iBXRestParamLandingBlockCloneCard,
  iBXRestParamLandingBlockGetById,
  iBXRestParamLandingBlockGetContent,
  iBXRestParamLandingBlockGetContentFromRepository,
  iBXRestParamLandingBlockGetRepository,
  iBXRestParamLandingBlockUpdateAttrs,
  iBXRestParamLandingBlockUpdateCards,
  iBXRestParamLandingBlockUpdateContent,
  iBXRestParamLandingBlockUpdateNodes,
  iBXRestParamLandingBlockUpdateStyles,
  iBXRestParamLandingBlockUploadFile
} from '../../typification/rest/landing/block'
import {
  iBXRestParamLandingBlockGetList,
  iBXRestParamLandingBlockGetManifest
} from '../../typification/rest/landing'
import { $addCard, $block, $changeAnchor, $changeNodeName, $cloneCard, $getById, $getContent, $getContentFromRepository, $getList, $getManifest, $getManifestFile, $getRepository, $landing, $removeCard, $updateAttrs, $updateCards, $updateContent, $updateNodes, $updateStyles, $uploadFile } from '../../consts/part-name-methods'

export class BXRestNavvyLandingBlock  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет карточку блока с изменённым содержимым
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-add-card.html
   */
  public addCard(param: iBXRestParamLandingBlockAddCard) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockAddCard
    >([$landing, $block, $addCard], param)
  }
  /**
   * Изменяет символьный код якоря блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-change-anchor.html
   */
  public changeAnchor(param: iBXRestParamLandingBlockChangeAnchor) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockChangeAnchor
    >([$landing, $block, $changeAnchor], param)
  }
  /**
   * Изменяет название тега ноды блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-change-node-name.html
   */
  public changeNodeName(param: iBXRestParamLandingBlockChangeNodeName) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockChangeNodeName
    >([$landing, $block, $changeNodeName], param)
  }
  /**
   * Клонирует карточку блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-clone-card.html
   */
  public cloneCard(param: iBXRestParamLandingBlockCloneCard) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockCloneCard
    >([$landing, $block, $cloneCard], param)
  }
  /**
   * Возвращает блок по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-by-id.html
   */
  public getById(param: iBXRestParamLandingBlockGetById) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetByIdResult,
      iBXRestLandingBlockGetByIdResult,
      iBXRestParamLandingBlockGetById
    >([$landing, $block, $getById], param)
  }
  /**
   * Возвращает содержимое блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-content.html
   */
  public getContent(param: iBXRestParamLandingBlockGetContent) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetContentResult,
      iBXRestLandingBlockGetContentResult,
      iBXRestParamLandingBlockGetContent
    >([$landing, $block, $getContent], param)
  }
  /**
   * Возвращает содержимое блока из репозитория до его добавления на страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-content-from-repository.html
   */
  public getContentFromRepository(param: iBXRestParamLandingBlockGetContentFromRepository) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetContentFromRepositoryResult,
      iBXRestLandingBlockGetContentFromRepositoryResult,
      iBXRestParamLandingBlockGetContentFromRepository
    >([
    $landing, $block, $getContentFromRepository
  ], param)
  }
  /**
   * Возвращает список блоков страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-list.html
   */
  public getList(param: iBXRestParamLandingBlockGetList) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetListResult,
      iBXRestLandingBlockGetListResult,
      iBXRestParamLandingBlockGetList
    >([$landing, $block, $getList], param)
  }
  /**
   * Возвращает манифест блока, уже размещённого на странице
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-manifest.html
   */
  public getManifest(param: iBXRestParamLandingBlockGetManifest) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetManifestResult,
      iBXRestLandingBlockGetManifestResult,
      iBXRestParamLandingBlockGetManifest
    >([$landing, $block, $getManifest], param)
  }
  /**
   * Возвращает манифест блока из репозитория
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-manifest-file.html
   */
  public getManifestFile(param: iBXRestParamLandingBlockGetContentFromRepository) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetManifestFileResult,
      iBXRestLandingBlockGetManifestFileResult,
      iBXRestParamLandingBlockGetContentFromRepository
    >([$landing, $block, $getManifestFile], param)
  }
  /**
   * Возвращает список блоков из репозитория
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-get-repository.html
   */
  public getRepository(param: iBXRestParamLandingBlockGetRepository = {}) {
    return this.Navvy.simple<
      iBXRestLandingBlockGetRepositoryResult,
      iBXRestLandingBlockGetRepositoryResult,
      iBXRestParamLandingBlockGetRepository
    >([$landing, $block, $getRepository], param)
  }
  /**
   * Удаляет карточку блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-remove-card.html
   */
  public removeCard(param: iBXRestParamLandingBlockCloneCard) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockCloneCard
    >([$landing, $block, $removeCard], param)
  }
  /**
   * Изменяет атрибуты нод блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-update-attrs.html
   */
  public updateAttrs(param: iBXRestParamLandingBlockUpdateAttrs) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockUpdateAttrs
    >([$landing, $block, $updateAttrs], param)
  }
  /**
   * Массово изменяет карточки блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-update-cards.html
   */
  public updateCards(param: iBXRestParamLandingBlockUpdateCards) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockUpdateCards
    >([$landing, $block, $updateCards], param)
  }
  /**
   * Обновляет содержимое размещённого на странице блока произвольным содержимым
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-update-content.html
   */
  public updateContent(param: iBXRestParamLandingBlockUpdateContent) {
    return this.Navvy.simple<
      iBXRestLandingBlockUpdateContentResult,
      iBXRestLandingBlockUpdateContentResult,
      iBXRestParamLandingBlockUpdateContent
    >([$landing, $block, $updateContent], param)
  }
  /**
   * Изменяет содержимое нод блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-update-nodes.html
   */
  public updateNodes(param: iBXRestParamLandingBlockUpdateNodes) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockUpdateNodes
    >([$landing, $block, $updateNodes], param)
  }
  /**
   * Изменяет стили блока
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-update-styles.html
   */
  public updateStyles(param: iBXRestParamLandingBlockUpdateStyles) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingBlockUpdateStyles
    >([$landing, $block, $updateStyles], param)
  }
  /**
   * Загружает файл и привязывает его к блоку
   * @see https://apidocs.bitrix24.ru/api-reference/landing/block/methods/landing-block-upload-file.html
   */
  public uploadFile(param: iBXRestParamLandingBlockUploadFile) {
    return this.Navvy.simple<
      iBXRestLandingBlockUploadFileResult,
      iBXRestLandingBlockUploadFileResult,
      iBXRestParamLandingBlockUploadFile
    >([$landing, $block, $uploadFile], param)
  }
}
