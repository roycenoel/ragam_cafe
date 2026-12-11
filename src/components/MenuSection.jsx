import { useState } from 'react'
import { MENU } from '../data'
import { Icon, SectionTitle, VegMark } from './common'

const TAB_ICONS = { Starters: 'Soup', 'Main Course': 'Utensils', Beverages: 'Coffee', Desserts: 'CakeSlice' }

export default function MenuSection() {
  const tabs = Object.keys(MENU)
  const [tab, setTab] = useState(tabs[0])
  const [vegOnly, setVegOnly] = useState(false)
  const items = MENU[tab].filter((i) => !vegOnly || i.veg)

  return (
    <section id="menu" className="section">
      <div className="container">
        <SectionTitle before="Our" highlight="Menu" subtitle="From crisp dosas to creamy shakes, something for every mood" />

        <div className="menu-controls">
          <div className="menu-tabs" role="tablist">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
                <Icon name={TAB_ICONS[t]} size={17} /> {t}
              </button>
            ))}
          </div>
          <label className="veg-toggle">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
            <span className="switch" />
            Veg only
          </label>
        </div>

        <div className="menu-list" key={tab + vegOnly}>
          {items.map((i) => (
            <div key={i.name} className="menu-item">
              <div>
                <h4>
                  <VegMark veg={i.veg} /> {i.name}
                </h4>
                <p>{i.desc}</p>
              </div>
              <span className="price">₹{i.price}</span>
            </div>
          ))}
          {!items.length && <p className="menu-empty">No vegetarian items in this category.</p>}
        </div>
      </div>
    </section>
  )
}
