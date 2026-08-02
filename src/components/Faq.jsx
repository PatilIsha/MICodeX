import React, { useState } from 'react'

const Faq = ({ items }) => {
  const [open, setOpen] = useState(0)

  return (
    <div className="mx-faq">
      {items.map((item, i) => (
        <div className={`mx-glass mx-faq-item ${open === i ? 'mx-open' : ''}`} key={item.q} data-rv>
          <button
            type="button"
            className="mx-faq-q"
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            {item.q}
            <i className="bi bi-plus-lg"></i>
          </button>
          <div className="mx-faq-a">
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Faq
