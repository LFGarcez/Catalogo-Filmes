import { Outlet } from '@tanstack/react-router'
import Header from '../components/Header'

function RootLayout() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Header />
            <Outlet />
        </div>
    )
}

export default RootLayout