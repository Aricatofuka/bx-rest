import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingLandingAddBlockResult,
  iBXRestLandingLandingAddByTemplateResult,
  iBXRestLandingLandingCopyBlockResult,
  iBXRestLandingLandingGetAdditionalFieldsResult,
  iBXRestLandingLandingGetListResult,
  iBXRestLandingLandingMoveBlockResult,
  iBXRestParamLandingLandingAdd,
  iBXRestParamLandingLandingAddBlock,
  iBXRestParamLandingLandingAddByTemplate,
  iBXRestParamLandingLandingCopy,
  iBXRestParamLandingLandingCopyBlock,
  iBXRestParamLandingLandingDelete,
  iBXRestParamLandingLandingDeleteBlock,
  iBXRestParamLandingLandingDownBlock,
  iBXRestParamLandingLandingFavoriteBlock,
  iBXRestParamLandingLandingGetList,
  iBXRestParamLandingLandingMarkDelete,
  iBXRestParamLandingLandingMarkDeletedBlock,
  iBXRestParamLandingLandingMove,
  iBXRestParamLandingLandingRemoveEntities,
  iBXRestParamLandingLandingResolveIdByPublicUrl,
  iBXRestParamLandingLandingUnfavoriteBlock,
  iBXRestParamLandingLandingUpdate
} from '../../typification/rest/landing/landing'
import { $add, $addBlock, $addByTemplate, $copy, $copyBlock, $delete, $deleteBlock, $downBlock, $favoriteBlock, $getAdditionalFields, $getList, $getPreview, $getPublicUrl, $hideBlock, $landing, $markDelete, $markDeletedBlock, $markUndelete, $markUndeletedBlock, $move, $moveBlock, $publication, $removeEntities, $resolveIdByPublicUrl, $showBlock, $unfavoriteBlock, $unpublic, $upBlock, $update } from '../../consts/part-name-methods'

export class BXRestNavvyLandingLanding  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-add.html
   */
  public add(param: iBXRestParamLandingLandingAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingLandingAdd
    >([$landing, $landing, $add], param)
  }
  /**
   * Добавляет новый блок на страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-add-block.html
   */
  public addBlock(param: iBXRestParamLandingLandingAddBlock) {
    return this.Navvy.simple<
      iBXRestLandingLandingAddBlockResult,
      iBXRestLandingLandingAddBlockResult,
      iBXRestParamLandingLandingAddBlock
    >([$landing, $landing, $addBlock], param)
  }
  /**
   * Создаёт страницу по шаблону
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-add-by-template.html
   */
  public addByTemplate(param: iBXRestParamLandingLandingAddByTemplate) {
    return this.Navvy.simple<
      iBXRestLandingLandingAddByTemplateResult,
      iBXRestLandingLandingAddByTemplateResult,
      iBXRestParamLandingLandingAddByTemplate
    >([$landing, $landing, $addByTemplate], param)
  }
  /**
   * Копирует страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-copy.html
   */
  public copy(param: iBXRestParamLandingLandingCopy) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingLandingCopy
    >([$landing, $landing, $copy], param)
  }
  /**
   * Копирует блок со страницы на страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-copy-block.html
   */
  public copyBlock(param: iBXRestParamLandingLandingCopyBlock) {
    return this.Navvy.simple<
      iBXRestLandingLandingCopyBlockResult,
      iBXRestLandingLandingCopyBlockResult,
      iBXRestParamLandingLandingCopyBlock
    >([$landing, $landing, $copyBlock], param)
  }
  /**
   * Удаляет страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-delete.html
   */
  public delete(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDelete
    >([$landing, $landing, $delete], param)
  }
  /**
   * Удаляет блок со страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-delete-block.html
   */
  public deleteBlock(param: iBXRestParamLandingLandingDeleteBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDeleteBlock
    >([$landing, $landing, $deleteBlock], param)
  }
  /**
   * Опускает блок на одну позицию вниз
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-down-block.html
   */
  public downBlock(param: iBXRestParamLandingLandingDownBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDownBlock
    >([$landing, $landing, $downBlock], param)
  }
  /**
   * Сохраняет блок в «Мои блоки»
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-favorite-block.html
   */
  public favoriteBlock(param: iBXRestParamLandingLandingFavoriteBlock) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingLandingFavoriteBlock
    >([$landing, $landing, $favoriteBlock], param)
  }
  /**
   * Возвращает дополнительные поля страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-get-additional-fields.html
   */
  public getAdditionalFields(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      iBXRestLandingLandingGetAdditionalFieldsResult,
      iBXRestLandingLandingGetAdditionalFieldsResult,
      iBXRestParamLandingLandingDelete
    >([
    $landing, $landing, $getAdditionalFields
  ], param)
  }
  /**
   * Возвращает список страниц
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-get-list.html
   */
  public getList(param: iBXRestParamLandingLandingGetList = {}) {
    return this.Navvy.simple<
      iBXRestLandingLandingGetListResult,
      iBXRestLandingLandingGetListResult,
      iBXRestParamLandingLandingGetList
    >([$landing, $landing, $getList], param)
  }
  /**
   * Возвращает путь к превью страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-get-preview.html
   */
  public getPreview(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      string,
      string,
      iBXRestParamLandingLandingDelete
    >([$landing, $landing, $getPreview], param)
  }
  /**
   * Возвращает публичный URL страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-get-public-url.html
   */
  public getPublicUrl(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      string,
      string,
      iBXRestParamLandingLandingDelete
    >([$landing, $landing, $getPublicUrl], param)
  }
  /**
   * Скрывает блок на странице
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-hide-block.html
   */
  public hideBlock(param: iBXRestParamLandingLandingDeleteBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDeleteBlock
    >([$landing, $landing, $hideBlock], param)
  }
  /**
   * Помечает страницу как удалённую
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-mark-delete.html
   */
  public markDelete(param: iBXRestParamLandingLandingMarkDelete) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingLandingMarkDelete
    >([$landing, $landing, $markDelete], param)
  }
  /**
   * Помечает блок как удалённый без физического удаления
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-mark-deleted-block.html
   */
  public markDeletedBlock(param: iBXRestParamLandingLandingMarkDeletedBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingMarkDeletedBlock
    >([
    $landing, $landing, $markDeletedBlock
  ], param)
  }
  /**
   * Восстанавливает страницу из удалённых
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-mark-undelete.html
   */
  public markUndelete(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingLandingDelete
    >([$landing, $landing, $markUndelete], param)
  }
  /**
   * Восстанавливает блок из удалённых
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-mark-undeleted-block.html
   */
  public markUndeletedBlock(param: iBXRestParamLandingLandingDownBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDownBlock
    >([
    $landing, $landing, $markUndeletedBlock
  ], param)
  }
  /**
   * Перемещает страницу в другой сайт или папку
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-move.html
   */
  public move(param: iBXRestParamLandingLandingMove) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingMove
    >([$landing, $landing, $move], param)
  }
  /**
   * Перемещает блок со страницы на страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-move-block.html
   */
  public moveBlock(param: iBXRestParamLandingLandingCopyBlock) {
    return this.Navvy.simple<
      iBXRestLandingLandingMoveBlockResult,
      iBXRestLandingLandingMoveBlockResult,
      iBXRestParamLandingLandingCopyBlock
    >([$landing, $landing, $moveBlock], param)
  }
  /**
   * Публикует страницу
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-publication.html
   */
  public publication(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDelete
    >([$landing, $landing, $publication], param)
  }
  /**
   * Удаляет блоки и изображения страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-remove-entities.html
   */
  public removeEntities(param: iBXRestParamLandingLandingRemoveEntities) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingRemoveEntities
    >([$landing, $landing, $removeEntities], param)
  }
  /**
   * Возвращает идентификатор страницы по публичному URL
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-resolve-id-by-public-url.html
   */
  public resolveIdByPublicUrl(param: iBXRestParamLandingLandingResolveIdByPublicUrl) {
    return this.Navvy.simple<
      iBXRestLandingLandingAddByTemplateResult,
      iBXRestLandingLandingAddByTemplateResult,
      iBXRestParamLandingLandingResolveIdByPublicUrl
    >([
    $landing, $landing, $resolveIdByPublicUrl
  ], param)
  }
  /**
   * Показывает скрытый блок на странице
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-show-block.html
   */
  public showBlock(param: iBXRestParamLandingLandingDeleteBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDeleteBlock
    >([$landing, $landing, $showBlock], param)
  }
  /**
   * Удаляет блок из «Моих блоков»
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-unfavorite-block.html
   */
  public unfavoriteBlock(param: iBXRestParamLandingLandingUnfavoriteBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingUnfavoriteBlock
    >([$landing, $landing, $unfavoriteBlock], param)
  }
  /**
   * Снимает страницу с публикации
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-unpublic.html
   */
  public unpublic(param: iBXRestParamLandingLandingDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDelete
    >([$landing, $landing, $unpublic], param)
  }
  /**
   * Поднимает блок на одну позицию вверх
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/block-methods/landing-landing-up-block.html
   */
  public upBlock(param: iBXRestParamLandingLandingDownBlock) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingDownBlock
    >([$landing, $landing, $upBlock], param)
  }
  /**
   * Изменяет параметры страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/methods/landing-landing-update.html
   */
  public update(param: iBXRestParamLandingLandingUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingLandingUpdate
    >([$landing, $landing, $update], param)
  }
}

