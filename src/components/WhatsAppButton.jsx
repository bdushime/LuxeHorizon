import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contact } from '../data/content.js'
import './WhatsAppButton.css'

// Floating "Talk to our experts" WhatsApp button, shown on every public page
// (bottom-right corner) so visitors can reach the team on WhatsApp directly.
// On the homepage it waits until the visitor scrolls past the hero, because
// the hero's own "Get in touch / Contact" link sits in that same corner.
export default function WhatsAppButton() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    if (!isHome) return undefined
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  const hidden = isHome && !pastHero

  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float ${hidden ? 'is-hidden' : ''}`}
      aria-label="Talk to our experts on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <svg className="wa-float-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.33.67 4.5 1.84 6.34L4 29l7.93-1.81a12.1 12.1 0 0 0 4.11.72C22.66 27.9 28 22.55 28 15.95 28 9.36 22.66 3 16.04 3Zm0 22.7c-1.33 0-2.62-.26-3.83-.77l-.27-.12-4.71 1.08 1.1-4.53-.18-.28a9.87 9.87 0 0 1-1.58-5.36c0-5.47 4.47-9.92 9.97-9.92 5.48 0 9.94 4.45 9.94 9.92S21.52 25.7 16.04 25.7Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.62-.93-2.22-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.12 3.22 5.13 4.52.72.31 1.28.49 1.71.63.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"
        />
      </svg>
      <span className="wa-float-label">Talk to our experts</span>
    </a>
  )
}
