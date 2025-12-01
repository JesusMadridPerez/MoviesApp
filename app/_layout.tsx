import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { Stack } from 'expo-router'
import React from 'react'
import '../global.css'

const RootLayout = () => {
  //nowPlayingAction();
const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
    <Stack screenOptions={{headerShown: false}}></Stack>
    </QueryClientProvider>
  )
}

export default RootLayout
