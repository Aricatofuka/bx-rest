import { BXRestMapDiskFolder } from '../../map/disk/folder'
import { Navvy } from '../../services/navvy'
import {
  iBXRestDiskFolderAddSubFolderParam,
  iBXRestDiskFolderCopyToParam,
  iBXRestDiskFolderMoveToParam,
  iBXRestDiskFolderRenameParam,
  iBXRestDiskFolderUploadFileParam,
  iBXRestParamDiskFileGet,
  iBXRestParamDiskFileMarkDeleted,
  iBXRestParamFolderDeleteTree,
  iBXRestParamFolderGetChildren,
  iBXRestParamFolderGetExternalLink,
  iBXRestParamFolderRestore,
  iBXRestDiskFolderGetFieldsHttp,
  iBXRestParamDiskFolderShareToUser
} from '../../typification/rest/disk'

import { $addsubfolder, $copyto, $deletetree, $disk, $folder, $get, $getExternalLink, $getFields, $getchildren, $markdeleted, $moveto, $rename, $restore, $sharetouser, $uploadfile } from '../../consts/part-name-methods'

export class BXRestNavvyDiskFolder {
  protected url = {
    getFields: [$disk, $folder, $getFields],
    get: [$disk, $folder, $get],
    getChildren: [$disk, $folder, $getchildren],
    addSubFolder: [$disk, $folder, $addsubfolder],
    copyTo: [$disk, $folder, $copyto],
    moveTo: [$disk, $folder, $moveto],
    rename: [$disk, $folder, $rename],
    deleteTree: [$disk, $folder, $deletetree],
    markDeleted: [$disk, $folder, $markdeleted],
    restore: [$disk, $folder, $restore],
    uploadFile: [$disk, $folder, $uploadfile],
    getExternalLink: [$disk, $folder, $getExternalLink],
    shareToUser: [$disk, $folder, $sharetouser]
  }
  private Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает папку по идентификатору
   *
   * @param param
   */
  get(param: iBXRestParamDiskFileGet) {
    return this.Navvy.simple(
      this.url.get,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Создает дочернюю папку
   *
   * @param param
   */
  addSubFolder(param: iBXRestDiskFolderAddSubFolderParam) {
    return this.Navvy.simple(
      this.url.addSubFolder,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Копирует папку в указанную папку
   *
   * @param param
   */
  copyTo(param: iBXRestDiskFolderCopyToParam) {
    return this.Navvy.simple(
      this.url.copyTo,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Перемещает папку в указанную папку
   *
   * @param param
   */
  moveTo(param: iBXRestDiskFolderMoveToParam) {
    return this.Navvy.simple(
      this.url.moveTo,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Переименовывает папку
   *
   * @param param
   */
  rename(param: iBXRestDiskFolderRenameParam) {
    return this.Navvy.simple(
      this.url.rename,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Уничтожает папку и всё её дочерние элементы навсегда
   * В ответе 'result': true - успешное уничтожение папки
   *
   * @param param
   */
  deleteTree(param: iBXRestParamFolderDeleteTree) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamFolderDeleteTree>(
      this.url.deleteTree,
      param
    )
  }

  /**
   * Перемещает папку в корзину
   *
   * @param param
   */
  markDeleted(param: iBXRestParamDiskFileMarkDeleted) {
    return this.Navvy.simple(
      this.url.markDeleted,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Восстанавливает папку из корзины
   *
   * @param param
   */
  restore(param: iBXRestParamFolderRestore) {
    return this.Navvy.simple(
      this.url.restore,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Метод возвращает публичную ссылку
   *
   * @param param
   */
  getExternalLink(param: iBXRestParamFolderGetExternalLink) {
    return this.Navvy.simple<string, string, iBXRestParamFolderGetExternalLink>(
      this.url.getExternalLink,
      param
    )
  }

  /**
   * Возвращает описание полей папки
   */
  getFields() {
    return this.Navvy.simple<iBXRestDiskFolderGetFieldsHttp>(
      this.url.getFields
    )
  }

  /**
   * Назначает права доступа на папку
   */
  shareToUser(param: iBXRestParamDiskFolderShareToUser) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamDiskFolderShareToUser
    >(this.url.shareToUser, param)
  }

  /**
   * Загружает новый файл в указанную папку
   *
   * @param param
   */
  uploadFile(param: iBXRestDiskFolderUploadFileParam) {
    return this.Navvy.simple(
      this.url.uploadFile,
      param,
      BXRestMapDiskFolder.FolderHttpToFolder
    )
  }

  /**
   * Возвращает список файлов и папок, которые находятся непосредственно в папке
   *
   * @param param
   */
  getChildren(param: iBXRestParamFolderGetChildren) {
    return this.Navvy.simple(
      this.url.getChildren,
      param,
      BXRestMapDiskFolder.getChildren
    )
  }

}
