import { Navvy } from '../../../services/navvy'
import type {
  iBXRestNoteCollectionFieldGetResult,
  iBXRestNoteCollectionFieldListResult,
  iBXRestParamNoteCollectionFieldList
} from '../../../typification/rest/note/collection/field'
import {
  iBXRestNoteCollectionFieldName,
  iBXRestNoteCollectionFieldSelect,
  iBXRestParamNoteFieldGet
} from '../../../typification/rest/note'
import { $collection, $field, $get, $list, $note } from '../../../consts/part-name-methods'

export class BXRestNavvyNoteCollectionField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля базы знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-field-get.html
   */
  get(param: iBXRestParamNoteFieldGet<
    iBXRestNoteCollectionFieldName,
    iBXRestNoteCollectionFieldSelect
  >) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionFieldGetResult,
      iBXRestNoteCollectionFieldGetResult,
      iBXRestParamNoteFieldGet<
        iBXRestNoteCollectionFieldName,
        iBXRestNoteCollectionFieldSelect
      >
    >([$note, $collection, $field, $get], param)
  }

  /**
   * Возвращает список полей базы знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/collection/note-collection-field-list.html
   */
  list(param: iBXRestParamNoteCollectionFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestNoteCollectionFieldListResult,
      iBXRestNoteCollectionFieldListResult,
      iBXRestParamNoteCollectionFieldList
    >([$note, $collection, $field, $list], param)
  }
}
