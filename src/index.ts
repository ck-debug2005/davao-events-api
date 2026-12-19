
import { Hono } from 'hono'

const app = new Hono()

// Home endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Welcome to Davao Events API!',
    status: 'success',
  })
})

// Events endpoint
app.get('/api/events', (c) => {
  const events = [
    {
      id: 1,
      name: 'Kadayawan Festival',
      location: 'Davao City',
      category: 'Festival',
      date: '2027-08-01',
    },
    {
      id: 2,
      name: 'Davao Food Festival',
      location: 'Davao City',
      category: 'Food',
      date: '2027-09-15',
    },
  ]

  return c.json({
    status: 'success',
    total: events.length,
    data: events,
  })
})

// Weather endpoint - Open-Meteo
app.get('/api/weather', async (c) => {
  try {
    const latitude = 7.0731
    const longitude = 125.6128

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    )

    if (!response.ok) {
      return c.json({
        status: 'error',
        message: 'Unable to fetch weather data',
      }, 502)
    }

    const data = await response.json()

    return c.json({
      status: 'success',
      location: 'Davao City, Philippines',
      data,
    })
  } catch (error) {
    return c.json({
      status: 'error',
      message: 'Weather service unavailable',
    }, 500)
  }
})

export default app

