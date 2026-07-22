import * as React from 'react'

type UiStoreValue = {
  mobileNavOpen: boolean
  setMobileNavOpen: (open: boolean) => void
}

const UiStoreContext = React.createContext<UiStoreValue | null>(null)

export function UiStoreProvider({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)

  const value = React.useMemo(() => ({ mobileNavOpen, setMobileNavOpen }), [mobileNavOpen])

  return <UiStoreContext.Provider value={value}>{children}</UiStoreContext.Provider>
}

export function useUiStore() {
  const context = React.useContext(UiStoreContext)
  if (!context) throw new Error('useUiStore must be used within a UiStoreProvider')
  return context
}
