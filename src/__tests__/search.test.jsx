import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Properties from '../pages/Properties'
import { MemoryRouter } from 'react-router-dom'

describe('Properties search', ()=>{
  it('filters by city query param', ()=>{
    render(
      <MemoryRouter initialEntries={["/properties?city=Miami"]}>
        <Properties />
      </MemoryRouter>
    )

    expect(screen.getByText(/Luxury Villa/)).toBeInTheDocument()
  })
})