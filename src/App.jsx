import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './components/Dashboard.jsx'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import PropertyForm from './components/PropertyForm.jsx'

export default function App() {
	return (
		<div className="min-h-screen">
			<div className="border-b bg-white">
				<div className="mx-auto flex max-w-6xl items-center justify-between p-4">
					<Link to="/" className="text-lg font-semibold text-primary">Rent Wise</Link>
					<nav className="flex items-center gap-4 text-sm">
						<Link className="text-gray-700 hover:text-primary" to="/">Dashboard</Link>
						<Link className="text-gray-700 hover:text-primary" to="/properties/new">Add Property</Link>
						<Link className="text-gray-700 hover:text-primary" to="/login">Login</Link>
					</nav>
				</div>
			</div>
			<Routes>
				<Route path="/" element={<Dashboard />} />
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route path="/properties/new" element={<PropertyForm />} />
				<Route path="*" element={<div className="p-6">Not found</div>} />
			</Routes>
		</div>
	)
}