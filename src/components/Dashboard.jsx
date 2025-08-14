import { Link } from 'react-router-dom'

export default function Dashboard() {
	return (
		<div className="mx-auto max-w-6xl p-6">
			<header className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold">Rent Wise Dashboard</h1>
				<nav className="flex items-center gap-3">
					<Link className="text-sm text-gray-600 hover:text-gray-900" to="/">Dashboard</Link>
					<Link className="text-sm text-gray-600 hover:text-gray-900" to="/properties/new">Add Property</Link>
					<Link className="text-sm text-gray-600 hover:text-gray-900" to="/login">Login</Link>
				</nav>
			</header>
			<main className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
				<section className="col-span-2 rounded-lg border bg-white p-5 shadow-sm">
					<h2 className="mb-3 text-lg font-medium">Properties Overview</h2>
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<div className="rounded-md border p-4">
							<p className="text-sm text-gray-500">Total Properties</p>
							<p className="text-2xl font-semibold">12</p>
						</div>
						<div className="rounded-md border p-4">
							<p className="text-sm text-gray-500">Occupied</p>
							<p className="text-2xl font-semibold">9</p>
						</div>
						<div className="rounded-md border p-4">
							<p className="text-sm text-gray-500">Vacant</p>
							<p className="text-2xl font-semibold">3</p>
						</div>
						<div className="rounded-md border p-4">
							<p className="text-sm text-gray-500">Monthly Revenue</p>
							<p className="text-2xl font-semibold">$14,200</p>
						</div>
					</div>
				</section>
				<aside className="rounded-lg border bg-white p-5 shadow-sm">
					<h2 className="mb-3 text-lg font-medium">Recent Activity</h2>
					<ul className="space-y-2 text-sm text-gray-700">
						<li>Lease renewed for Apt 3B</li>
						<li>New tenant application for 22 Oak St</li>
						<li>Maintenance ticket closed: HVAC repair</li>
					</ul>
				</aside>
			</main>
		</div>
	)
}