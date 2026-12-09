import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestNoteDocumentSearchFieldGetResult,
  iBXRestNoteDocumentSearchFieldListResult,
  iBXRestParamNoteDocumentSearchFieldList
} from '../../../../typification/rest/note/document/search/field'
import {
  iBXRestNoteCollectionFieldSelect,
  iBXRestNoteDocumentSearchFieldName,
  iBXRestParamNoteFieldGet
} from '../../../../typification/rest/note'
import { $document, $field, $get, $list, $note, $search } from '../../../../consts/part-name-methods'

export class BXRestNavvyNoteDocumentSearchField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля результата поиска документов
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-search-field-get.html
   */
  get(param: iBXRestParamNoteFieldGet<
    iBXRestNoteDocumentSearchFieldName,
    iBXRestNoteCollectionFieldSelect
  >) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentSearchFieldGetResult,
      iBXRestNoteDocumentSearchFieldGetResult,
      iBXRestParamNoteFieldGet<
        iBXRestNoteDocumentSearchFieldName,
        iBXRestNoteCollectionFieldSelect
      >
    >([$note, $document, $search, $field, $get], param)
  }

  /**
   * Возвращает список полей результата поиска документов
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-search-field-list.html
   */
  list(param: iBXRestParamNoteDocumentSearchFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentSearchFieldListResult,
      iBXRestNoteDocumentSearchFieldListResult,
      iBXRestParamNoteDocumentSearchFieldList
    >([$note, $document, $search, $field, $list], param)
  }
}
