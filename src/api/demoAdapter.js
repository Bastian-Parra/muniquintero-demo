const todayISO = new Date().toISOString().slice(0, 10)

const dailyStats = [
  { dayOfWeek: 'Monday', date: todayISO, count: 12 },
  { dayOfWeek: 'Tuesday', date: todayISO, count: 17 },
  { dayOfWeek: 'Wednesday', date: todayISO, count: 15 },
  { dayOfWeek: 'Thursday', date: todayISO, count: 19 },
  { dayOfWeek: 'Friday', date: todayISO, count: 14 },
  { dayOfWeek: 'Saturday', date: todayISO, count: 8 },
  { dayOfWeek: 'Sunday', date: todayISO, count: 6 }
]

const lastWeekStats = [
  { dayOfWeek: 'Monday', date: todayISO, count: 8 },
  { dayOfWeek: 'Tuesday', date: todayISO, count: 11 },
  { dayOfWeek: 'Wednesday', date: todayISO, count: 9 },
  { dayOfWeek: 'Thursday', date: todayISO, count: 13 },
  { dayOfWeek: 'Friday', date: todayISO, count: 10 },
  { dayOfWeek: 'Saturday', date: todayISO, count: 7 },
  { dayOfWeek: 'Sunday', date: todayISO, count: 5 }
]

const monthlyStats = [
  { date: 'Semana 1', count: 58 },
  { date: 'Semana 2', count: 64 },
  { date: 'Semana 3', count: 52 },
  { date: 'Semana 4', count: 71 }
]

const categories = [
  {
    id: 1,
    name: 'Seguridad Pública',
    situations: [
      { id: 11, name: 'Robo en vía pública' },
      { id: 12, name: 'Disturbios' },
      { id: 13, name: 'Riña' }
    ]
  },
  {
    id: 2,
    name: 'Convivencia',
    situations: [
      { id: 21, name: 'Ruido molesto' },
      { id: 22, name: 'Conflicto vecinal' }
    ]
  }
]

const filteredReportsByDay = {
  MAÑANA: [
    { situation: 'Robo en vía pública', count: 8 },
    { situation: 'Ruido molesto', count: 5 },
    { situation: 'Disturbios', count: 4 }
  ],
  TARDE: [
    { situation: 'Conflicto vecinal', count: 7 },
    { situation: 'Riña', count: 5 },
    { situation: 'Ruido molesto', count: 4 }
  ],
  NOCHE: [
    { situation: 'Disturbios', count: 9 },
    { situation: 'Robo en vía pública', count: 6 },
    { situation: 'Riña', count: 4 }
  ],
  MADRUGADA: [
    { situation: 'Ruido molesto', count: 6 },
    { situation: 'Disturbios', count: 5 },
    { situation: 'Robo en vía pública', count: 4 }
  ]
}

const pieBySituation = {
  'Robo en vía pública': { MAÑANA: 8, TARDE: 5, NOCHE: 6, MADRUGADA: 2 },
  Disturbios: { MAÑANA: 4, TARDE: 5, NOCHE: 9, MADRUGADA: 5 },
  'Ruido molesto': { MAÑANA: 5, TARDE: 4, NOCHE: 3, MADRUGADA: 6 },
  'Conflicto vecinal': { MAÑANA: 2, TARDE: 7, NOCHE: 3, MADRUGADA: 1 },
  Riña: { MAÑANA: 3, TARDE: 5, NOCHE: 4, MADRUGADA: 2 }
}

const mostCommon = [
  { situationId: 'Disturbios', count: 23 },
  { situationId: 'Robo en vía pública', count: 19 },
  { situationId: 'Ruido molesto', count: 18 },
  { situationId: 'Conflicto vecinal', count: 13 }
]

const reports = [
  {
    id: 1,
    reporter_name: 'Operador Demo',
    report_date: '2026-03-08',
    call_time: '15:20:00',
    situation: 'Robo en vía pública',
    location: 'Av. Principal #123',
    institution: 'Seguridad Ciudadana',
    shift: 'TARDE'
  }
]

const getPayload = (config) => {
  if (!config?.data) return {}
  if (typeof config.data === 'string') {
    try {
      return JSON.parse(config.data)
    } catch {
      return {}
    }
  }
  return config.data
}

const normalizeUrl = (url = '') => url.replace(/^https?:\/\/[^/]+/, '')

const makeResponse = (config, data, status = 200) => ({
  data,
  status,
  statusText: 'OK',
  headers: {},
  config,
  request: {}
})

export const demoAdapter = async (config) => {
  const method = (config.method || 'get').toLowerCase()
  const normalized = normalizeUrl(config.url)
  const [path, query = ''] = normalized.split('?')
  const params = new URLSearchParams(query)
  const payload = getPayload(config)

  if (method === 'post' && path === '/api/auth/login') {
    return makeResponse(config, {
      token: 'demo-token',
      id: payload?.role === 'CENCO' ? 202 : 101,
      id_rol: payload?.role === 'CENCO' ? 2 : 1,
      role: payload?.role || 'SUPERVISOR',
      username: payload?.username || 'demo@portfolio.local',
      name: payload?.role === 'CENCO' ? 'Operador Demo' : 'Supervisor Demo'
    })
  }

  if (method === 'get' && path === '/api/auth/token') {
    return makeResponse(config, {
      id: 101,
      id_rol: 1,
      role: 'SUPERVISOR',
      username: 'supervisor.demo@portfolio.local',
      name: 'Supervisor Demo'
    })
  }

  if (method === 'get' && path === '/api/reports/count') {
    return makeResponse(config, { count: 164 })
  }

  if (method === 'get' && path === '/api/reports/get') {
    return makeResponse(config, reports)
  }

  if (method === 'get' && path.startsWith('/api/reports/getId/')) {
    return makeResponse(config, reports[0])
  }

  if (method === 'get' && path === '/api/shiftsession/active') {
    return makeResponse(config, {
      active: true,
      session: {
        id: 901,
        shift_id: 3,
        user_id: 101,
        start_time: '2026-03-08T08:00:00.000Z'
      }
    })
  }

  if (method === 'post' && path === '/api/shiftsession/start') {
    return makeResponse(config, {
      session: {
        id: 902,
        shift_id: payload?.shift_id || 3,
        user_id: payload?.user_id || 101,
        start_time: new Date().toISOString()
      }
    })
  }

  if (method === 'post' && path === '/api/shiftsession/close') {
    return makeResponse(config, { ok: true })
  }

  if (method === 'get' && path === '/api/shiftsession/all') {
    return makeResponse(config, [
      {
        id: 901,
        user: { id: 101, name: 'Supervisor Demo' },
        shift: { id: 3, name: 'TARDE' },
        started_at: '2026-03-01T14:00:00.000Z',
        ended_at: '2026-03-01T22:00:00.000Z'
      }
    ])
  }

  if (method === 'get' && path === '/api/stats/daily') {
    return makeResponse(config, dailyStats)
  }

  if (method === 'get' && path === '/api/stats/weekly') {
    const offset = Number(params.get('weekOffset') || '0')
    return makeResponse(config, offset === 1 ? lastWeekStats : dailyStats)
  }

  if (method === 'get' && path === '/api/stats/monthly') {
    return makeResponse(config, monthlyStats)
  }

  if (method === 'get' && path === '/api/stats/filtered-reports') {
    const shift = params.get('shift') || 'MAÑANA'
    return makeResponse(config, filteredReportsByDay[shift] || filteredReportsByDay.MAÑANA)
  }

  if (method === 'get' && path === '/api/stats/filtered-reports-2') {
    return makeResponse(config, pieBySituation)
  }

  if (method === 'get' && path === '/api/stats/most-common') {
    return makeResponse(config, { data: mostCommon })
  }

  if (method === 'get' && path.startsWith('/api/stats/coordinates/')) {
    return makeResponse(config, [
      {
        id: 1,
        latitude: -32.791174,
        longitude: -71.520953,
        situation: 'Robo en vía pública',
        call_time: '15:20:00',
        report_date: '2026-03-08',
        location: 'Av. Principal #123'
      }
    ])
  }

  if (method === 'get' && path === '/api/situations/getAllSituationsByCategory') {
    return makeResponse(config, categories)
  }

  return makeResponse(config, { message: 'Demo endpoint not implemented', path }, 200)
}
