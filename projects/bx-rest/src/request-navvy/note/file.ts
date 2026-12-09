import { Navvy } from '../../services/navvy'
import type {
  iBXRestNoteFileAddResult,
  iBXRestParamNoteFileAdd
} from '../../typification/rest/note/file'
import { iBXRestParamNoteFileGet } from '../../typification/rest/note'
import { $add, $file, $get, $note } from '../../consts/part-name-methods'
import { BXRestNavvyNoteFileField } from './file/field'

export class BXRestNavvyNoteFile  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля файла документа (`note.file.field.*`).
   */
  public readonly field = new BXRestNavvyNoteFileField()

  /**
   * Загружает файл в документ
   * @see https://apidocs.bitrix24.ru/api-reference/note/file/note-file-add.html
   */
  add(param: iBXRestParamNoteFileAdd) {
    return this.Navvy.simpleV3<
      iBXRestNoteFileAddResult,
      iBXRestNoteFileAddResult,
      iBXRestParamNoteFileAdd
    >([$note, $file, $add], param)
  }

  /**
   * Возвращает данные файла документа и блок Markdown для вставки
   * @see https://apidocs.bitrix24.ru/api-reference/note/file/note-file-get.html
   */
  get(param: iBXRestParamNoteFileGet) {
    return this.Navvy.simpleV3<
      iBXRestNoteFileAddResult,
      iBXRestNoteFileAddResult,
      iBXRestParamNoteFileGet
    >([$note, $file, $get], param)
  }
}
