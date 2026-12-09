import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingSiteFullExportResult,
  iBXRestLandingSiteGetAdditionalFieldsResult,
  iBXRestLandingSiteGetFoldersResult,
  iBXRestLandingSiteGetGroupBindingsResult,
  iBXRestLandingSiteGetListResult,
  iBXRestLandingSiteGetPublicUrlResult,
  iBXRestLandingSiteGetRightsResult,
  iBXRestParamLandingSiteAdd,
  iBXRestParamLandingSiteAddFolder,
  iBXRestParamLandingSiteBindingToGroup,
  iBXRestParamLandingSiteBindingToMenu,
  iBXRestParamLandingSiteDelete,
  iBXRestParamLandingSiteFullExport,
  iBXRestParamLandingSiteGetFolders,
  iBXRestParamLandingSiteGetGroupBindings,
  iBXRestParamLandingSiteGetList,
  iBXRestParamLandingSiteGetPublicUrl,
  iBXRestParamLandingSiteGetMenuBindings,
  iBXRestParamLandingSiteGetRights,
  iBXRestParamLandingSiteMarkDelete,
  iBXRestParamLandingSitePublicationFolder,
  iBXRestParamLandingSiteSetRights,
  iBXRestParamLandingSiteUnpublicFolder,
  iBXRestParamLandingSiteUpdate,
  iBXRestParamLandingSiteUpdateFolder
} from '../../typification/rest/landing/site'
import { $add, $addFolder, $bindingToGroup, $bindingToMenu, $delete, $fullExport, $getAdditionalFields, $getFolders, $getGroupBindings, $getList, $getMenuBindings, $getPreview, $getPublicUrl, $getRights, $landing, $markDelete, $markFolderDelete, $markFolderUndelete, $markUndelete, $publication, $publicationFolder, $setRights, $site, $unbindingFromGroup, $unbindingFromMenu, $unpublic, $unpublicFolder, $update, $updateFolder } from '../../consts/part-name-methods'

export class BXRestNavvyLandingSite  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет сайт
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-add.html
   */
  public add(param: iBXRestParamLandingSiteAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingSiteAdd
    >([$landing, $site, $add], param)
  }
  /**
   * Добавляет папку в сайт
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-add-folder.html
   */
  public addFolder(param: iBXRestParamLandingSiteAddFolder) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingSiteAddFolder
    >([$landing, $site, $addFolder], param)
  }
  /**
   * Привязывает базу знаний к рабочей группе
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/knowledge-base/landing-site-binding-to-group.html
   */
  public bindingToGroup(param: iBXRestParamLandingSiteBindingToGroup) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteBindingToGroup
    >([$landing, $site, $bindingToGroup], param)
  }
  /**
   * Привязывает базу знаний к меню
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/knowledge-base/landing-site-binding-to-menu.html
   */
  public bindingToMenu(param: iBXRestParamLandingSiteBindingToMenu) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteBindingToMenu
    >([$landing, $site, $bindingToMenu], param)
  }
  /**
   * Удаляет сайт
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-delete.html
   */
  public delete(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteDelete
    >([$landing, $site, $delete], param)
  }
  /**
   * Экспортирует сайт и его страницы в массив
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-full-export.html
   */
  public fullExport(param: iBXRestParamLandingSiteFullExport) {
    return this.Navvy.simple<
      iBXRestLandingSiteFullExportResult,
      iBXRestLandingSiteFullExportResult,
      iBXRestParamLandingSiteFullExport
    >([$landing, $site, $fullExport], param)
  }
  /**
   * Возвращает дополнительные поля сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-get-additional-fields.html
   */
  public getAdditionalFields(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetAdditionalFieldsResult,
      iBXRestLandingSiteGetAdditionalFieldsResult,
      iBXRestParamLandingSiteDelete
    >([
    $landing, $site, $getAdditionalFields
  ], param)
  }
  /**
   * Возвращает папки сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-get-folders.html
   */
  public getFolders(param: iBXRestParamLandingSiteGetFolders) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetFoldersResult,
      iBXRestLandingSiteGetFoldersResult,
      iBXRestParamLandingSiteGetFolders
    >([$landing, $site, $getFolders], param)
  }
  /**
   * Возвращает привязки баз знаний к рабочим группам
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/knowledge-base/landing-site-get-group-bindings.html
   */
  public getGroupBindings(param: iBXRestParamLandingSiteGetGroupBindings = {}) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetGroupBindingsResult,
      iBXRestLandingSiteGetGroupBindingsResult,
      iBXRestParamLandingSiteGetGroupBindings
    >([$landing, $site, $getGroupBindings], param)
  }
  /**
   * Возвращает список сайтов
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-get-list.html
   */
  public getList(param: iBXRestParamLandingSiteGetList = {}) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetListResult,
      iBXRestLandingSiteGetListResult,
      iBXRestParamLandingSiteGetList
    >([$landing, $site, $getList], param)
  }
  /**
   * Возвращает привязки баз знаний к меню
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/knowledge-base/landing-site-get-menu-bindings.html
   */
  public getMenuBindings(param: iBXRestParamLandingSiteGetMenuBindings = {}) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetGroupBindingsResult,
      iBXRestLandingSiteGetGroupBindingsResult,
      iBXRestParamLandingSiteGetMenuBindings
    >([$landing, $site, $getMenuBindings], param)
  }
  /**
   * Возвращает URL превью сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-get-preview.html
   */
  public getPreview(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      string,
      string,
      iBXRestParamLandingSiteDelete
    >([$landing, $site, $getPreview], param)
  }
  /**
   * Возвращает публичный URL сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-get-public-url.html
   */
  public getPublicUrl(param: iBXRestParamLandingSiteGetPublicUrl) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetPublicUrlResult,
      iBXRestLandingSiteGetPublicUrlResult,
      iBXRestParamLandingSiteGetPublicUrl
    >([$landing, $site, $getPublicUrl], param)
  }
  /**
   * Возвращает права текущего пользователя на сайт
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/extended-model/landing-site-get-rights.html
   */
  public getRights(param: iBXRestParamLandingSiteGetRights) {
    return this.Navvy.simple<
      iBXRestLandingSiteGetRightsResult,
      iBXRestLandingSiteGetRightsResult,
      iBXRestParamLandingSiteGetRights
    >([$landing, $site, $getRights], param)
  }
  /**
   * Помечает сайт как удалённый
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-mark-delete.html
   */
  public markDelete(param: iBXRestParamLandingSiteMarkDelete) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingSiteMarkDelete
    >([$landing, $site, $markDelete], param)
  }
  /**
   * Помечает папку сайта как удалённую
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-mark-folder-delete.html
   */
  public markFolderDelete(param: iBXRestParamLandingSiteMarkDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteMarkDelete
    >([$landing, $site, $markFolderDelete], param)
  }
  /**
   * Восстанавливает папку сайта из корзины
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-mark-folder-undelete.html
   */
  public markFolderUndelete(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteDelete
    >([
    $landing, $site, $markFolderUndelete
  ], param)
  }
  /**
   * Восстанавливает сайт из корзины
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-mark-undelete.html
   */
  public markUndelete(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingSiteDelete
    >([$landing, $site, $markUndelete], param)
  }
  /**
   * Публикует сайт и все его страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-publication.html
   */
  public publication(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingSiteDelete
    >([$landing, $site, $publication], param)
  }
  /**
   * Публикует папку сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-publication-folder.html
   */
  public publicationFolder(param: iBXRestParamLandingSitePublicationFolder) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSitePublicationFolder
    >([$landing, $site, $publicationFolder], param)
  }
  /**
   * Устанавливает права доступа к сайту
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/extended-model/landing-site-set-rights.html
   */
  public setRights(param: iBXRestParamLandingSiteSetRights) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteSetRights
    >([$landing, $site, $setRights], param)
  }
  /**
   * Отвязывает базу знаний от рабочей группы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/knowledge-base/landing-site-unbinding-from-group.html
   */
  public unbindingFromGroup(param: iBXRestParamLandingSiteBindingToGroup) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteBindingToGroup
    >([
    $landing, $site, $unbindingFromGroup
  ], param)
  }
  /**
   * Отвязывает базу знаний от меню
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/knowledge-base/landing-site-unbinding-from-menu.html
   */
  public unbindingFromMenu(param: iBXRestParamLandingSiteBindingToMenu) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteBindingToMenu
    >([
    $landing, $site, $unbindingFromMenu
  ], param)
  }
  /**
   * Снимает сайт и все его страницы с публикации
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-unpublic.html
   */
  public unpublic(param: iBXRestParamLandingSiteDelete) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingSiteDelete
    >([$landing, $site, $unpublic], param)
  }
  /**
   * Снимает папку сайта с публикации
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-unpublic-folder.html
   */
  public unpublicFolder(param: iBXRestParamLandingSiteUnpublicFolder) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteUnpublicFolder
    >([$landing, $site, $unpublicFolder], param)
  }
  /**
   * Обновляет параметры сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-update.html
   */
  public update(param: iBXRestParamLandingSiteUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteUpdate
    >([$landing, $site, $update], param)
  }
  /**
   * Обновляет параметры папки сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/site/landing-site-update-folder.html
   */
  public updateFolder(param: iBXRestParamLandingSiteUpdateFolder) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSiteUpdateFolder
    >([$landing, $site, $updateFolder], param)
  }
}

