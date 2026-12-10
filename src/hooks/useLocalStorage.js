import { useCallback, useRef, useState } from 'react'

function useLocalStorage(key, initialValue, validateValue) {
  const [initialState] = useState(() => {
    let serializedValue
    try {
      serializedValue = window.localStorage.getItem(key)
    } catch {
      return {
        value: initialValue,
        error: 'Penyimpanan lokal tidak dapat dibaca. Perubahan mungkin tidak tersimpan.',
        shouldPersist: false,
      }
    }

    if (serializedValue === null) {
      return { value: initialValue, error: '' }
    }

    let parsedValue
    try {
      parsedValue = JSON.parse(serializedValue)
    } catch (error) {
      if (!(error instanceof SyntaxError)) {
        throw error
      }

      return {
        value: initialValue,
        error: 'Data produk di penyimpanan lokal rusak. Data contoh ditampilkan.',
      }
    }

    if (!validateValue(parsedValue)) {
      return {
        value: initialValue,
        error: 'Format data produk di penyimpanan lokal tidak valid. Data contoh ditampilkan.',
      }
    }

    return { value: parsedValue, error: '' }
  })

  const [value, setValue] = useState(initialState.value)
  const [storageError, setStorageError] = useState(initialState.error)
  const valueRef = useRef(initialState.value)

  const updateValue = useCallback((nextValue) => {
    const updatedValue =
      typeof nextValue === 'function' ? nextValue(valueRef.current) : nextValue
    valueRef.current = updatedValue
    setValue(updatedValue)

    try {
      window.localStorage.setItem(key, JSON.stringify(updatedValue))
      setStorageError('')
    } catch (error) {
      const detail = error instanceof Error ? ` ${error.message}` : ''
      setStorageError(`Perubahan tidak dapat disimpan ke penyimpanan lokal.${detail}`)
    }
  }, [key])

  return [value, updateValue, storageError]
}

export default useLocalStorage
