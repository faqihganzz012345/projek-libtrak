import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [initialState] = useState(() => {
    try {
      const savedValue = window.localStorage.getItem(key)
      return {
        value: savedValue === null ? initialValue : JSON.parse(savedValue),
        error: '',
      }
    } catch (error) {
      return {
        value: initialValue,
        error:
          error instanceof Error ? error.message : 'Tidak dapat membaca data.',
      }
    }
  })
  const [value, setValue] = useState(initialState.value)
  const [storageError, setStorageError] = useState(initialState.error)

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
      setStorageError('')
    } catch (error) {
      setStorageError(
        error instanceof Error ? error.message : 'Tidak dapat menulis data.',
      )
    }
  }, [key, value])

  useEffect(() => {
    function syncFromAnotherTab(event) {
      if (event.key !== key) return

      try {
        setValue(event.newValue === null ? initialValue : JSON.parse(event.newValue))
        setStorageError('')
      } catch {
        setStorageError('Data di tab lain tidak dapat dibaca.')
      }
    }

    window.addEventListener('storage', syncFromAnotherTab)
    return () => window.removeEventListener('storage', syncFromAnotherTab)
  }, [initialValue, key])

  return [value, setValue, storageError]
}
