import { Link } from 'react-router-dom'

export default function Login() {
	return (
		<div className="mx-auto flex min-h-screen max-w-md flex-col justify-center p-6">
			<h1 className="mb-6 text-center text-2xl font-semibold">Welcome back</h1>
			<form className="rounded-lg border bg-white p-6 shadow-sm">
				<label className="mb-3 block text-sm font-medium">
					Email
					<input
						type="email"
						className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary"
						placeholder="you@example.com"
					/>
				</label>
				<label className="mb-4 block text-sm font-medium">
					Password
					<input
						type="password"
						className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary"
						placeholder="••••••••"
					/>
				</label>
				<button type="submit" className="w-full rounded-md bg-primary px-4 py-2 font-medium text-white hover:opacity-95">
					Sign in
				</button>
				<p className="mt-4 text-center text-sm text-gray-600">
					Don't have an account? <Link className="text-primary hover:underline" to="/register">Create one</Link>
				</p>
			</form>
		</div>
	)
}