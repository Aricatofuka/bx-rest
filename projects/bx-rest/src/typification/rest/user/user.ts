import { iBXRestYesNo } from '../base/yes-no'

export interface iBXRestUser extends iBXRestUserBase {
    ID: number
    IS_ONLINE?: boolean
    DATE_REGISTER?: Date,
    PERSONAL_BIRTHDAY?: Date,
    LAST_LOGIN?: Date
}

export interface iBXRestUserHttp extends iBXRestUserBase {
    ID: string
    IS_ONLINE?: iBXRestYesNo
    DATE_REGISTER?: string
    PERSONAL_BIRTHDAY?: string
    LAST_LOGIN?: string
}

interface iBXRestUserBase {
    /** Profile fields can be absent because of scope restrictions or `select`. */
    XML_ID?: string
    ACTIVE?: boolean
    EMAIL?: string
    NAME?: string
    LAST_NAME?: string | null
    SECOND_NAME?: string | null
    TITLE?: string | null
    TIMESTAMP_X?: string | Record<string, never>
    LAST_ACTIVITY_DATE?: string | Record<string, never>
    USER_TYPE?: string
    PERSONAL_GENDER?: iAllBXGender,
    PERSONAL_PROFESSION?: string,
    PERSONAL_WWW?: string,
    PERSONAL_BIRTHDAY?: string | Date,
    PERSONAL_PHOTO?: string | null,
    PERSONAL_ICQ?: string | null,
    PERSONAL_PHONE?: string | null,
    PERSONAL_FAX?: string | null,
    PERSONAL_MOBILE?: string | null,
    PERSONAL_PAGER?: string | null,
    PERSONAL_STREET?: string | null,
    PERSONAL_CITY?: string | null,
    PERSONAL_STATE?: string | null,
    PERSONAL_ZIP?: string | null,
    PERSONAL_COUNTRY?: string | null,
    TIME_ZONE?: string,
    WORK_COMPANY?: string,
    WORK_POSITION?: string | null,
    WORK_PHONE?: string,
    UF_DEPARTMENT?: number[] | null,
    UF_INTERESTS?: string | null,
    UF_SKILLS?: string | null,
    UF_WEB_SITES?: string | null,
    UF_XING?: string | null,
    UF_LINKEDIN?: string | null,
    UF_FACEBOOK?: string | null,
    UF_TWITTER?: string | null,
    UF_SKYPE?: string | null,
    UF_DISTRICT?: string | null,
    UF_PHONE_INNER?: string | null,
    [keys: string]: unknown // Custom fields returned by the application scope.
}

export type iAllBXGender = 'M' | 'F' | '' // wtf BX? Where is others 48 gender?

export type iBXRestUserKey = keyof iBXRestUser

export type MapKeyBx<Type> = {
    [Property in keyof Type]: string
}

/** Field codes and labels vary with the granted user scope. */
export type iBXRestUserHttpField = Record<string, string>
