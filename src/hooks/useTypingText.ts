import { useEffect, useState } from 'react'

export function useTypingText(words: string[], speed = 100, pause = 1600) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words.length) return undefined

    const currentWord = words[index % words.length]
    const timeout = window.setTimeout(() => {
      setText((previous) => {
        const nextText = isDeleting
          ? currentWord.slice(0, previous.length - 1)
          : currentWord.slice(0, previous.length + 1)
        return nextText
      })

      if (!isDeleting && text === currentWord) {
        window.setTimeout(() => setIsDeleting(true), pause)
      }
      if (isDeleting && text === '') {
        setIsDeleting(false)
        setIndex((current) => current + 1)
      }
    }, isDeleting ? speed / 2 : speed)

    return () => window.clearTimeout(timeout)
  }, [index, isDeleting, pause, speed, text, words])

  return { text, isDeleting }
}
