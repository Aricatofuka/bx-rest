import { Navvy } from '../../../services/navvy'
import type { iBXRestNoteDocumentTreeListResult } from '../../../typification/rest/note/document/tree'
import { iBXRestParamNoteDocumentTreeList } from '../../../typification/rest/note'
import { $document, $list, $note, $tree } from '../../../consts/part-name-methods'
import { BXRestNavvyNoteDocumentTreeField } from './tree/field'

export class BXRestNavvyNoteDocumentTree  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля дерева документов (`note.document.tree.field.*`).
   */
  public readonly field = new BXRestNavvyNoteDocumentTreeField()

  /**
   * Возвращает дерево документов одной базы знаний
   * @see https://apidocs.bitrix24.ru/api-reference/note/document/note-document-tree-list.html
   */
  list(param: iBXRestParamNoteDocumentTreeList) {
    return this.Navvy.simpleV3<
      iBXRestNoteDocumentTreeListResult,
      iBXRestNoteDocumentTreeListResult,
      iBXRestParamNoteDocumentTreeList
    >([$note, $document, $tree, $list], param)
  }
}
