import moment from 'moment-timezone';

export interface TimeZoneInfo {
  name: string;
  offset: string;
  time: string;
  date: string;
  abbr: string;
}

export class TimeZoneManager {
  private static readonly COMMON_TIMEZONES = [
    'America/New_York',
    'America/Los_Angeles',
    'America/Denver',
    'America/Chicago',
    'Europe/London',
    'Europe/Paris',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Hong_Kong',
    'Australia/Sydney',
    'Australia/Melbourne',
    'Asia/Dubai',
    'Asia/Singapore',
    'Asia/Bangkok',
    'UTC',
  ];

  /**
   * Get current time in a specific timezone
   */
  static getCurrentTimeInZone(timezone: string): TimeZoneInfo {
    const time = moment.tz(timezone);

    return {
      name: timezone,
      offset: time.format('Z'),
      time: time.format('HH:mm:ss'),
      date: time.format('YYYY-MM-DD'),
      abbr: time.format('z'),
    };
  }

  /**
   * Get current time in multiple timezones
   */
  static getCurrentTimeInMultipleZones(
    timezones: string[] = this.COMMON_TIMEZONES
  ): TimeZoneInfo[] {
    return timezones.map((tz) => this.getCurrentTimeInZone(tz));
  }

  /**
   * Get all available timezones
   */
  static getAllTimezones(): string[] {
    return moment.tz.names();
  }

  /**
   * Get common timezones (predefined list)
   */
  static getCommonTimezones(): string[] {
    return this.COMMON_TIMEZONES;
  }

  /**
   * Convert time from one timezone to another
   */
  static convertTime(
    timeString: string,
    fromTimezone: string,
    toTimezone: string
  ): string {
    const time = moment.tz(timeString, 'HH:mm:ss', fromTimezone);
    return time.tz(toTimezone).format('HH:mm:ss');
  }

  /**
   * Get timezone offset in hours
   */
  static getTimezoneOffset(timezone: string): number {
    return moment.tz(timezone).utcOffset() / 60;
  }

  /**
   * Get timezone by city/country
   */
  static searchTimezones(query: string): string[] {
    return moment
      .tz.names()
      .filter((tz) => tz.toLowerCase().includes(query.toLowerCase()));
  }
}
