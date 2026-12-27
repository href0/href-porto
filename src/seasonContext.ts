import { createContext, useContext } from 'react'
import type { Season } from './seasonal'
export const SeasonContext = createContext<Season>('spring')
export const useCurrentSeason = () => useContext(SeasonContext)
