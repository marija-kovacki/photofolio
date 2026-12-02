const gallery = document.querySelector('.gallery')
const lightbox = document.getElementById('lightbox')
const lightboxImg = document.getElementById('lightboxImg')
const lightboxTitle = document.getElementById('lightboxTitle')

let lastFocused = null

// Open lightbox
function openLightbox(src, title = '', alt = '') {
  if (!lightbox || !lightboxImg) return

  lastFocused = document.activeElement

  lightboxImg.src = src
  lightboxImg.alt = alt

  if (lightboxTitle) {
    lightboxTitle.textContent = title
  }

  lightbox.classList.add('is-open')
  lightbox.setAttribute('aria-hidden', 'false')

  document.documentElement.style.overflow = 'hidden'

  const closeBtn = lightbox.querySelector('.lightbox__close')
  closeBtn?.focus()
}

// Close lightbox
function closeLightbox() {
  if (!lightbox || !lightboxImg) return

  lightbox.classList.remove('is-open')
  lightbox.setAttribute('aria-hidden', 'true')

  lightboxImg.src = ''
  lightboxImg.alt = ''

  if (lightboxTitle) {
    lightboxTitle.textContent = ''
  }

  document.documentElement.style.overflow = ''

  lastFocused?.focus?.()
  lastFocused = null
}

// Open gallery images
if (gallery) {
  gallery.addEventListener('click', (e) => {
    const card = e.target.closest('.card')
    if (!card) return

    const img = card.querySelector('img')
    const full = card.dataset.full || img?.src
    const title = card.dataset.title || 'Untitled'

    if (!full) return

    if (window.gtag) {
      gtag('event', 'photo_open', {
        photo_title: title,
        photo_index: [...gallery.querySelectorAll('.card')].indexOf(card),
      })
    }

    openLightbox(full, title, img?.alt || '')
  })
}

// Close lightbox by clicking Close button or backdrop
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) {
      closeLightbox()
    }
  })
}

// Keyboard interaction
document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('is-open')) return

  // Close with Escape
  if (e.key === 'Escape') {
    e.preventDefault()
    closeLightbox()
    return
  }

  // Focus trap
  if (e.key === 'Tab') {
    const focusableElements = lightbox.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )

    const focusable = [...focusableElements].filter(
      (element) => element.getClientRects().length > 0,
    )

    if (!focusable.length) {
      e.preventDefault()
      return
    }

    const firstElement = focusable[0]
    const lastElement = focusable[focusable.length - 1]

    // Shift + Tab: move to last element
    if (
      e.shiftKey &&
      (document.activeElement === firstElement || !lightbox.contains(document.activeElement))
    ) {
      e.preventDefault()
      lastElement.focus()
    }

    // Tab: move to first element
    else if (
      !e.shiftKey &&
      (document.activeElement === lastElement || !lightbox.contains(document.activeElement))
    ) {
      e.preventDefault()
      firstElement.focus()
    }
  }
})

// Email obfuscation to protect from spam bots
;(function protectEmails() {
  // Obfuscated email (base64 encoded: "contact.marijak@gmail.com")
  const encodedEmail = 'Y29udGFjdC5tYXJpamFrQGdtYWlsLmNvbQ=='

  // Decode email
  const decodeEmail = (encoded) => {
    try {
      return atob(encoded)
    } catch (e) {
      return ''
    }
  }

  const email = decodeEmail(encodedEmail)

  if (!email) return

  // Find elements that need email protection
  const emailElements = document.querySelectorAll('[data-email]')

  emailElements.forEach((element) => {
    const isIcon = element.classList.contains('email-icon')
    const mailtoLink = `mailto:${email}`

    if (isIcon) {
      element.setAttribute('href', mailtoLink)
      element.setAttribute('aria-label', `Email: ${email}`)
    } else {
      const link = document.createElement('a')
      link.href = mailtoLink
      link.textContent = email
      link.setAttribute('rel', 'noopener noreferrer')
      element.appendChild(link)
    }
  })
})()
