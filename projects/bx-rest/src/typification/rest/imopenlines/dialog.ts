/** Параметры imopenlines.dialog.get. */
export interface iBXRestParamImopenlinesDialogGet {
  CHAT_ID?: number
  DIALOG_ID?: string
  SESSION_ID?: number
  USER_CODE?: string
}

/** Результат imopenlines.dialog.get. */
export interface iBXRestImopenlinesDialogGetResult {
  avatar: string
  background_id: number | null
  color: string
  counter: number
  date_create: string
  description: string | null
  dialog_id: string
  disk_folder_id: number
  entity_data_1: string
  entity_data_2: string
  entity_data_3: string
  entity_id: string
  entity_link: {
    id: string
    type: string
    url: string
  }
  entity_type: string
  extranet: boolean
  id: number
  is_new: boolean
  last_id: number
  last_message_id: number
  last_message_views: {
    count_of_viewers: number
    first_viewers: {
      date: string
      user_id: number
      user_name: string
    }[]
    message_id: number
  }
  manager_list: number[]
  marked_id: number
  message_count: number
  message_type: string
  mute_list: number[]
  name: string
  owner: number
  parent_chat_id: number
  parent_message_id: number
  permissions: Record<string, string>
  public: string
  readed_list: {
    date: string | null
    message_id: number
    user_id: number
    user_name: string
  }[]
  restrictions: Record<string, boolean>
  role: string
  text_field_enabled: boolean
  type: string
  unread_id: number
  user_counter: number
}
