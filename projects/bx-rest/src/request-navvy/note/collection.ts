import { Navvy } from '../../services/navvy'
import type {
  iBXRestNoteCollectionAddResult,
  iBXRestNoteCollectionArchiveResult,
  iBXRestNoteCollectionListResult,
  iBXRestParamNoteCollectionAdd,
  iBXRestParamNoteCollectionArchive,
  iBXRestParamNoteCollectionList,
  iBXRestParamNoteCollectionUpdate
} from '../../typification/rest/note/collection'
import { $add, $archive, $collection, $delete, $get, $list, $note, $update } from '../../consts/part-name-methods'
import { BXRestNavvyNoteCollectionField } from './collection/field'
import { restV3CursorNav } from '../../services/navvy/sequential-navs'
import { NOTE_COLLECTION_MAX_PAGE_SIZE, PAGE_SIZE } from '../../consts/page-size'

export class BXRestNavvyNoteCollection  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля базы знаний (`note.collection.field.*`).
   */
  public readonly field = new BXRestNavvyNoteCollectionField()

  /**
   * Создаёт базу знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-add.html
   */
  add(param: iBXRestParamNoteCollectionAdd) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionAddResult,
      iBXRestNoteCollectionAddResult,
      iBXRestParamNoteCollectionAdd
    >([$note, $collection, $add], param)
  }

  /**
   * Архивирует базу знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-archive.html
   */
  archive(param: iBXRestParamNoteCollectionArchive) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionArchiveResult,
      iBXRestNoteCollectionArchiveResult,
      iBXRestParamNoteCollectionArchive
    >([$note, $collection, $archive], param)
  }

  /**
   * Переносит базу знаний в корзину
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-delete.html
   */
  delete(param: iBXRestParamNoteCollectionArchive) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionArchiveResult,
      iBXRestNoteCollectionArchiveResult,
      iBXRestParamNoteCollectionArchive
    >([$note, $collection, $delete], param)
  }

  /**
   * Возвращает базу знаний по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-get.html
   */
  get(param: iBXRestParamNoteCollectionArchive) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionAddResult,
      iBXRestNoteCollectionAddResult,
      iBXRestParamNoteCollectionArchive
    >([$note, $collection, $get], param)
  }

  /**
   * Возвращает список доступных пользователю баз знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-list.html
   */
  list(param: iBXRestParamNoteCollectionList = {}) {
    return this.Navvy.pagNavSequentialV3<
      iBXRestNoteCollectionListResult,
      iBXRestNoteCollectionListResult,
      iBXRestParamNoteCollectionList
    >([$note, $collection, $list], param, restV3CursorNav(PAGE_SIZE, NOTE_COLLECTION_MAX_PAGE_SIZE))
  }

  /**
   * Переименовывает базу знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-update.html
   */
  update(param: iBXRestParamNoteCollectionUpdate) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionAddResult,
      iBXRestNoteCollectionAddResult,
      iBXRestParamNoteCollectionUpdate
    >([$note, $collection, $update], param)
  }
}

