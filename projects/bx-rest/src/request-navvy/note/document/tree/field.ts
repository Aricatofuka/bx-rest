import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestNoteDocumentTreeFieldGetResult,
  iBXRestNoteDocumentTreeFieldListResult,
  iBXRestParamNoteDocumentTreeFieldList
} from '../../../../typification/rest/note/document/tree/field'
import {
  iBXRestNoteCollectionFieldSelect,
  iBXRestNoteDocumentTreeFieldName,
  iBXRestParamNoteFieldGet
} from '../../../../typification/rest/note'
import { $document, $field, $get, $list, $note, $tree } from '../../../../consts/part-name-methods'

export class BXRestNavvyNoteDocumentTreeField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля дерева документов
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-tree-field-get.html
   */
  get(param: iBXRestParamNoteFieldGet<
    iBXRestNoteDocumentTreeFieldName,
    iBXRestNoteCollectionFieldSelect
  >) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentTreeFieldGetResult,
      iBXRestNoteDocumentTreeFieldGetResult,
      iBXRestParamNoteFieldGet<
        iBXRestNoteDocumentTreeFieldName,
        iBXRestNoteCollectionFieldSelect
      >
    >([$note, $document, $tree, $field, $get], param)
  }

  /**
   * Возвращает список полей дерева документов
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-tree-field-list.html
   */
  list(param: iBXRestParamNoteDocumentTreeFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentTreeFieldListResult,
      iBXRestNoteDocumentTreeFieldListResult,
      iBXRestParamNoteDocumentTreeFieldList
    >([$note, $document, $tree, $field, $list], param)
  }
}
