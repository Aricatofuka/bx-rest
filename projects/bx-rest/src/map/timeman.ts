import { iBXRestTimeManStatus, iBXRestTimeManStatusHttp } from '../typification/rest/timeman/status'

function durationInSeconds(value?: string | null): number {
  const parts = value?.split(':')
  if (parts?.length !== 3) return 0

  const [hours, minutes, seconds] = parts.map(Number)
  return hours * 3600 + minutes * 60 + seconds
}

export class BXRestMapTimeMan {
  static status(status: iBXRestTimeManStatusHttp | undefined): iBXRestTimeManStatus | undefined {
    if (status) {
      const res: iBXRestTimeManStatus = {
        STATUS: status.STATUS,
        TIME_START: (status.TIME_START) ? new Date(status.TIME_START) : undefined,
        TIME_FINISH: (status.TIME_FINISH) ? new Date(status.TIME_FINISH) : undefined,
        DURATION: durationInSeconds(status.DURATION),
        TIME_LEAKS: durationInSeconds(status.TIME_LEAKS),
        ACTIVE: status.ACTIVE,
        IP_OPEN: status.IP_OPEN,
        IP_CLOSE: status.IP_CLOSE,
        LAT_OPEN: status.LAT_OPEN,
        LON_OPEN: status.LON_OPEN,
        LAT_CLOSE: status.LAT_CLOSE,
        LON_CLOSE: status.LON_CLOSE,
        TZ_OFFSET: status.TZ_OFFSET
      }
      if (status.TIME_FINISH_DEFAULT) {
        res.TIME_FINISH_DEFAULT = new Date(status.TIME_FINISH_DEFAULT)
      }
      return res
    }

    return undefined
  }
}
