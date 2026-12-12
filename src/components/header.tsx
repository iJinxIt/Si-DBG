import { Link, useLocation } from 'react-router-dom'
import { Badge, Button, Layout, Menu, Space, Tag } from 'antd'
import './header.css'

const menuItems = [
    { key: '/', label: <Link to="/">Start</Link> },
    { key: '/flash', label: <Link to="/flash">Flash</Link> },
]

function ChipIcon() {
    return (
        <svg className="app-header__logo" width="20" height="20" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="2" />
            <path d="M10 3v2M14 3v2M10 19v2M14 19v2M3 10h2M3 14h2M19 10h2M19 14h2" />
        </svg>
    )
}

function Header() {
    const { pathname } = useLocation()

    // Layout drumherum, weil antd v6 die Header-Tokens (Höhe, Hintergrund, Padding) dort als CSS-Variablen ablegt
    return (
        <Layout className="app-header-layout">
            <Layout.Header className="app-header">
                <Link to="/" className="app-header__brand">
                    <ChipIcon />
                    Si-DBG
                </Link>
                <nav aria-label="Hauptnavigation" className="app-header__nav">
                    <Menu mode="horizontal" selectedKeys={[pathname]} items={menuItems} />
                </nav>
                <Space>
                    <Tag><Badge status="default" text="Kein Gerät" /></Tag>
                    <Button type="primary">Connect Device</Button>
                </Space>
            </Layout.Header>
        </Layout>
    )
}

export default Header
