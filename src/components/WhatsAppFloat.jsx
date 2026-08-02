import React from 'react'
import { WHATSAPP_URL } from '../data/site'

const WhatsAppFloat = () => (
  <a
    href={WHATSAPP_URL}
    className="mx-wa"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with MICodeX on WhatsApp"
    title="Chat on WhatsApp"
  >
    <i className="bi bi-whatsapp"></i>
  </a>
)

export default WhatsAppFloat
