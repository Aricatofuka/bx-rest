import { Navvy } from '../../../services/navvy'
import type {
  iBXRestNoteFileFieldGetResult,
  iBXRestNoteFileFieldListResult,
  iBXRestParamNoteFileFieldList
} from '../../../typification/rest/note/file/field'
import {
  iBXRestNoteCollectionFieldSelect,
  iBXRestNoteFileFieldName,
  iBXRestParamNoteFieldGet
} from '../../../typification/rest/note'
import { $field, $file, $get, $list, $note } from '../../../consts/part-name-methods'

export class BXRestNavvyNoteFileField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля файла документа
   * @see https://apidocs.bitrix24.ru/api-reference/note/file/note-file-field-get.html
   */
  get(param: iBXRestParamNoteFieldGet<
    iBXRestNoteFileFieldName,
    iBXRestNoteCollectionFieldSelect
  >) {
    return this.Navvy.simpleV3<
      iBXRestNoteFileFieldGetResult,
      iBXRestNoteFileFieldGetResult,
      iBXRestParamNoteFieldGet<
        iBXRestNoteFileFieldName,
        iBXRestNoteCollectionFieldSelect
      >
    >([$note, $file, $field, $get], param)
  }

  /**
   * Возвращает список полей файла документа
   * @see https://apidocs.bitrix24.ru/api-reference/note/file/note-file-field-list.html
   */
  list(param: iBXRestParamNoteFileFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestNoteFileFieldListResult,
      iBXRestNoteFileFieldListResult,
      iBXRestParamNoteFileFieldList
    >([$note, $file, $field, $list], param)
  }
}
