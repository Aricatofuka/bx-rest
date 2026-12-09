import { Navvy } from '../../../services/navvy'
import type {
  iBXRestNoteDocumentFieldGetResult,
  iBXRestNoteDocumentFieldListResult,
  iBXRestParamNoteDocumentFieldList
} from '../../../typification/rest/note/document/field'
import { iBXRestParamNoteFieldGet } from '../../../typification/rest/note'
import { $document, $field, $get, $list, $note } from '../../../consts/part-name-methods'

export class BXRestNavvyNoteDocumentField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля документа
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-field-get.html
   */
  get(param: iBXRestParamNoteFieldGet) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentFieldGetResult,
      iBXRestNoteDocumentFieldGetResult,
      iBXRestParamNoteFieldGet
    >([$note, $document, $field, $get], param)
  }

  /**
   * Возвращает список полей документа
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-field-list.html
   */
  list(param: iBXRestParamNoteDocumentFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentFieldListResult,
      iBXRestNoteDocumentFieldListResult,
      iBXRestParamNoteDocumentFieldList
    >([$note, $document, $field, $list], param)
  }
}
