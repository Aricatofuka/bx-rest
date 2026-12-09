import { Navvy } from '../../services/navvy'
import type {
  iBXRestNoteDocumentAddResult,
  iBXRestNoteDocumentArchiveResult,
  iBXRestNoteDocumentGetResult,
  iBXRestParamNoteDocumentAdd,
  iBXRestParamNoteDocumentArchive,
  iBXRestParamNoteDocumentUpdate
} from '../../typification/rest/note/document'
import { iBXRestParamNoteGet } from '../../typification/rest/note'
import { $add, $archive, $delete, $document, $get, $note, $update } from '../../consts/part-name-methods'
import { BXRestNavvyNoteDocumentField } from './document/field'
import { BXRestNavvyNoteDocumentSearch } from './document/search'
import { BXRestNavvyNoteDocumentTree } from './document/tree'

export class BXRestNavvyNoteDocument  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля документа базы знаний (`note.document.field.*`).
   */
  public readonly field = new BXRestNavvyNoteDocumentField()
  /**
   * Поиск документов (`note.document.search.*`).
   */
  public readonly search = new BXRestNavvyNoteDocumentSearch()
  /**
   * Дерево документов базы знаний (`note.document.tree.*`).
   */
  public readonly tree = new BXRestNavvyNoteDocumentTree()

  /**
   * Создаёт документ
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-add.html
   */
  add(param: iBXRestParamNoteDocumentAdd) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentAddResult,
      iBXRestNoteDocumentAddResult,
      iBXRestParamNoteDocumentAdd
    >([$note, $document, $add], param)
  }

  /**
   * Архивирует документ и его дочерние страницы
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-archive.html
   */
  archive(param: iBXRestParamNoteDocumentArchive) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentArchiveResult,
      iBXRestNoteDocumentArchiveResult,
      iBXRestParamNoteDocumentArchive
    >([$note, $document, $archive], param)
  }

  /**
   * Переносит документ и его дочерние страницы в корзину
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-delete.html
   */
  delete(param: iBXRestParamNoteDocumentArchive) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentArchiveResult,
      iBXRestNoteDocumentArchiveResult,
      iBXRestParamNoteDocumentArchive
    >([$note, $document, $delete], param)
  }

  /**
   * Возвращает документ с содержимым в Markdown
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-get.html
   */
  get(param: iBXRestParamNoteGet) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentGetResult,
      iBXRestNoteDocumentGetResult,
      iBXRestParamNoteGet
    >([$note, $document, $get], param)
  }

  /**
   * Обновляет заголовок и содержимое документа
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-update.html
   */
  update(param: iBXRestParamNoteDocumentUpdate) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentGetResult,
      iBXRestNoteDocumentGetResult,
      iBXRestParamNoteDocumentUpdate
    >([$note, $document, $update], param)
  }
}
