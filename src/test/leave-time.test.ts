import { describe, expect, it } from 'vitest'
import { formatCountdown, formatLeaveTime, timeAfterHours } from '../lib/leave-time'

describe('leave time calculations', () => {
  it('adds whole and fractional work hours', () => {
    const anchor = new Date(2026, 0, 2, 0, 0)
    expect(formatLeaveTime(timeAfterHours('08:30', 8, 0, anchor))).toBe('4:30 PM')
    expect(formatLeaveTime(timeAfterHours('09:15', 7, 30, anchor))).toBe('4:45 PM')
    expect(formatLeaveTime(timeAfterHours('08:30', 7, 15, anchor))).toBe('3:45 PM')
  })

  it('moves to the next day when the work period crosses midnight', () => {
    const anchor = new Date(2026, 0, 2, 0, 0)
    const result = timeAfterHours('22:30', 3, 0, anchor)
    expect(result.getDate()).toBe(3)
    expect(formatLeaveTime(result)).toBe('1:30 AM')
  })

  it('formats a live countdown as hours, minutes, and seconds', () => {
    expect(formatCountdown(2 * 60 * 60 * 1000 + 4 * 60 * 1000 + 9000)).toBe('02:04:09')
    expect(formatCountdown(-1000)).toBe('00:00:00')
  })
})