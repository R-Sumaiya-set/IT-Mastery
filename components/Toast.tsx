'use client'

import { forwardRef, useImperativeHandle, useState, useRef } from 'react'

export interface ToastHandle {
  show: (message: string) => void
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
const Toast = forwardRef<ToastHandle, {}>((_, ref) => {
  const [msg,     setMsg]     = useState('')
  const [visible, setVisible] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useImperativeHandle(ref, () => ({
    show(message: string) {
      setMsg(message)
      setVisible(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setVisible(false), 3200)
    },
  }))

  return (
    <div className={`toast ${visible ? 'show' : ''}`}>
      {msg}
    </div>
  )
})

Toast.displayName = 'Toast'
export default Toast