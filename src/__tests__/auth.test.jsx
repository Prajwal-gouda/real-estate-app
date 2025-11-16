import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { AuthProvider, useAuth } from '../context/AuthContext'
import React from 'react'

function wrapper({ children }){
  return <AuthProvider>{children}</AuthProvider>
}

describe('AuthContext', ()=>{
  beforeEach(()=> localStorage.clear())

  it('logs in and persists user', ()=>{
    const { result } = renderHook(()=> useAuth(), { wrapper })
    act(()=>{
      result.current.login('Test User')
    })
    expect(result.current.user).toEqual({ name: 'Test User' })
    // ensure localStorage wrote
    expect(JSON.parse(localStorage.getItem('rea_user'))).toEqual({ name: 'Test User' })
  })
})