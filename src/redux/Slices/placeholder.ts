import { createSlice } from '@reduxjs/toolkit'

type PlaceholderState = {
  initialized: boolean
}

const initialState: PlaceholderState = {
  initialized: true,
}

const placeholderSlice = createSlice({
  name: 'placeholder',
  initialState,
  reducers: {},
})

export const placeholderReducer = placeholderSlice.reducer