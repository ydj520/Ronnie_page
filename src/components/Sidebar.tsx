type SidebarItem = {
  id: string
  label: string
}

type SidebarProps = {
  items: SidebarItem[]
  activeId: string
}

function Sidebar({ items, activeId }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar__inner">
        <p className="sidebar__brand">Ronnie</p>
        <nav aria-label="页面导航">
          <ul className="sidebar__nav">
            {items.map((item) => {
              const isActive = item.id === activeId

              return (
                <li key={item.id}>
                  <a
                    className={`sidebar__link${isActive ? ' is-active' : ''}`}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
