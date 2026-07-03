import { useCallback, useEffect, useState } from 'react'
import { fetchDisbursements } from '../data/disbursements'

export function useDisbursements(scenario = 'success') {
  const [status, setStatus] = useState('loading')
  const [data, setData] = useState({ summary: [], rows: [], total: 0 })
  const [error, setError] = useState(null)

  const load = useCallback(
    (signal) => {
      setStatus('loading')
      setError(null)
      return fetchDisbursements({ signal, scenario })
        .then((res) => {
          setData(res)
          setStatus('ready')
        })
        .catch((err) => {
          if (err.name === 'AbortError') return
          setError(err)
          setStatus('error')
        })
    },
    [scenario],
  )

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
    return () => controller.abort()
  }, [load])

  const refresh = useCallback(() => load(), [load])

  return {
    status,
    error,
    summary: data.summary,
    rows: data.rows,
    total: data.total,
    isEmpty: status === 'ready' && data.rows.length === 0,
    refresh,
  }
}
