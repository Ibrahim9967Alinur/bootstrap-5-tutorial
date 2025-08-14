import { useState } from 'react'

export default function PropertyForm() {
	const [formData, setFormData] = useState({
		name: '',
		address: '',
		city: '',
		state: '',
		zip: '',
		rent: '',
		bedrooms: '',
		bathrooms: '',
		notes: '',
	})

	function handleChange(event) {
		const { name, value } = event.target
		setFormData((prev) => ({ ...prev, [name]: value }))
	}

	function handleSubmit(event) {
		event.preventDefault()
		alert(`Property saved: ${formData.name || 'Untitled'}`)
	}

	return (
		<div className="mx-auto max-w-3xl p-6">
			<h1 className="mb-6 text-2xl font-semibold">Add Property</h1>
			<form onSubmit={handleSubmit} className="space-y-4 rounded-lg border bg-white p-6 shadow-sm">
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<label className="block text-sm font-medium">
						Name
						<input name="name" value={formData.name} onChange={handleChange} className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="Property name" />
					</label>
					<label className="block text-sm font-medium sm:col-span-2">
						Address
						<input name="address" value={formData.address} onChange={handleChange} className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="123 Main St" />
					</label>
					<label className="block text-sm font-medium">
						City
						<input name="city" value={formData.city} onChange={handleChange} className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="Springfield" />
					</label>
					<label className="block text-sm font-medium">
						State
						<input name="state" value={formData.state} onChange={handleChange} className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="CA" />
					</label>
					<label className="block text-sm font-medium">
						ZIP
						<input name="zip" value={formData.zip} onChange={handleChange} className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="90210" />
					</label>
					<label className="block text-sm font-medium">
						Rent ($)
						<input name="rent" value={formData.rent} onChange={handleChange} type="number" className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="1500" />
					</label>
					<label className="block text-sm font-medium">
						Bedrooms
						<input name="bedrooms" value={formData.bedrooms} onChange={handleChange} type="number" className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="3" />
					</label>
					<label className="block text-sm font-medium">
						Bathrooms
						<input name="bathrooms" value={formData.bathrooms} onChange={handleChange} type="number" step="0.5" className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="2" />
					</label>
					<label className="block text-sm font-medium sm:col-span-2">
						Notes
						<textarea name="notes" value={formData.notes} onChange={handleChange} rows="4" className="mt-1 w-full rounded-md border p-2 outline-none focus:ring-2 focus:ring-primary" placeholder="Any additional details..." />
					</label>
				</div>
				<div className="flex justify-end gap-3">
					<button type="button" className="rounded-md border px-4 py-2">Cancel</button>
					<button type="submit" className="rounded-md bg-primary px-4 py-2 font-medium text-white hover:opacity-95">Save Property</button>
				</div>
			</form>
		</div>
	)
}