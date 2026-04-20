'use client'
import { useState, useEffect } from 'react'
import { clientAuthApi } from '../lib/api'
import type { ClientLoginRequest, ClientLoginResponse } from '../lib/types'

export function useClientAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [client, setClient] = useState<ClientLoginResponse | null>(null)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = () => {
    const authenticated = clientAuthApi.isAuthenticated()
    setIsAuthenticated(authenticated)

    if (authenticated) {
      const clientData = sessionStorage.getItem('clientData')
      if (clientData) {
        setClient(JSON.parse(clientData))
      }
    }

    setIsLoading(false)
  }

  const login = async (credentials: ClientLoginRequest): Promise<boolean> => {
    try {
      const response = await clientAuthApi.login(credentials)
      sessionStorage.setItem('clientAuthToken', response.token)
      sessionStorage.setItem('clientData', JSON.stringify(response))
      setClient(response)
      setIsAuthenticated(true)
      return true
    } catch {
      return false
    }
  }

  const logout = () => {
    clientAuthApi.logout()
    setClient(null)
    setIsAuthenticated(false)
  }

  return { isAuthenticated, isLoading, client, login, logout }
}