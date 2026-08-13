import { Router } from 'express';
import logger from '../config/logger';
import { TimeZoneManager } from '../utils/timezone';

const router = Router();

/**
 * GET /api/v1/clock/time/:timezone
 * Get current time in a specific timezone
 */
router.get('/time/:timezone', (req, res) => {
  try {
    const { timezone } = req.params;

    if (!timezone) {
      return res.status(400).json({
        error: {
          code: 'MISSING_TIMEZONE',
          message: 'Timezone parameter is required',
        },
      });
    }

    const timeInfo = TimeZoneManager.getCurrentTimeInZone(timezone);

    logger.info(`Fetched time for timezone: ${timezone}`);

    res.json({
      status: 'success',
      data: timeInfo,
    });
  } catch (error: any) {
    logger.error('Error fetching timezone time:', error.message);
    res.status(500).json({
      error: {
        code: 'TIMEZONE_ERROR',
        message: error.message || 'Failed to fetch timezone time',
      },
    });
  }
});

/**
 * GET /api/v1/clock/times
 * Get current time in multiple timezones
 * Query params: timezones (comma-separated list) or use defaults
 */
router.get('/times', (req, res) => {
  try {
    const { timezones } = req.query;

    let tzList: string[] = [];

    if (timezones && typeof timezones === 'string') {
      tzList = timezones.split(',').map((tz) => tz.trim());
    } else {
      tzList = TimeZoneManager.getCommonTimezones();
    }

    const times = TimeZoneManager.getCurrentTimeInMultipleZones(tzList);

    logger.info(`Fetched times for ${tzList.length} timezones`);

    res.json({
      status: 'success',
      data: times,
      count: times.length,
    });
  } catch (error: any) {
    logger.error('Error fetching multiple timezones:', error.message);
    res.status(500).json({
      error: {
        code: 'TIMEZONE_ERROR',
        message: error.message || 'Failed to fetch timezones',
      },
    });
  }
});

/**
 * GET /api/v1/clock/zones
 * Get list of all available timezones
 * Query params: query (optional search term), limit (optional, default 50)
 */
router.get('/zones', (req, res) => {
  try {
    const { query, limit = '50' } = req.query;

    let zones = TimeZoneManager.getAllTimezones();

    if (query && typeof query === 'string') {
      zones = TimeZoneManager.searchTimezones(query);
    }

    const limitNum = parseInt(limit as string) || 50;
    const paginatedZones = zones.slice(0, limitNum);

    logger.info(`Fetched ${paginatedZones.length} timezones`);

    res.json({
      status: 'success',
      data: paginatedZones,
      total: zones.length,
      returned: paginatedZones.length,
    });
  } catch (error: any) {
    logger.error('Error fetching timezone zones:', error.message);
    res.status(500).json({
      error: {
        code: 'TIMEZONE_ERROR',
        message: error.message || 'Failed to fetch timezone zones',
      },
    });
  }
});

/**
 * GET /api/v1/clock/common
 * Get common/popular timezones
 */
router.get('/common', (req, res) => {
  try {
    const commonZones = TimeZoneManager.getCommonTimezones();

    logger.info(`Fetched ${commonZones.length} common timezones`);

    res.json({
      status: 'success',
      data: commonZones,
      count: commonZones.length,
    });
  } catch (error: any) {
    logger.error('Error fetching common timezones:', error.message);
    res.status(500).json({
      error: {
        code: 'TIMEZONE_ERROR',
        message: error.message || 'Failed to fetch common timezones',
      },
    });
  }
});

/**
 * GET /api/v1/clock/offset/:timezone
 * Get UTC offset for a specific timezone
 */
router.get('/offset/:timezone', (req, res) => {
  try {
    const { timezone } = req.params;

    if (!timezone) {
      return res.status(400).json({
        error: {
          code: 'MISSING_TIMEZONE',
          message: 'Timezone parameter is required',
        },
      });
    }

    const offset = TimeZoneManager.getTimezoneOffset(timezone);

    logger.info(`Fetched offset for timezone: ${timezone}`);

    res.json({
      status: 'success',
      data: {
        timezone,
        offset_hours: offset,
        offset_string: offset >= 0 ? `+${offset}` : `${offset}`,
      },
    });
  } catch (error: any) {
    logger.error('Error fetching timezone offset:', error.message);
    res.status(500).json({
      error: {
        code: 'TIMEZONE_ERROR',
        message: error.message || 'Failed to fetch timezone offset',
      },
    });
  }
});

/**
 * POST /api/v1/clock/convert
 * Convert time from one timezone to another
 */
router.post('/convert', (req, res) => {
  try {
    const { time, from_timezone, to_timezone } = req.body;

    if (!time || !from_timezone || !to_timezone) {
      return res.status(400).json({
        error: {
          code: 'MISSING_PARAMS',
          message: 'time, from_timezone, and to_timezone are required',
        },
      });
    }

    const convertedTime = TimeZoneManager.convertTime(
      time,
      from_timezone,
      to_timezone
    );

    logger.info(
      `Converted time from ${from_timezone} to ${to_timezone}: ${time} -> ${convertedTime}`
    );

    res.json({
      status: 'success',
      data: {
        original_time: time,
        from_timezone,
        to_timezone,
        converted_time: convertedTime,
      },
    });
  } catch (error: any) {
    logger.error('Error converting time:', error.message);
    res.status(500).json({
      error: {
        code: 'CONVERSION_ERROR',
        message: error.message || 'Failed to convert time',
      },
    });
  }
});

export default router;
