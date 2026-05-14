import React from "react";

const HelpPage = () => {
	return (
		<div className="max-w-5xl mx-auto px-4 py-16">
			{/* Hero */}
			<div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-10 text-white mb-12">
				<div className="absolute inset-0 opacity-30">
					<div className="w-72 h-72 bg-white rounded-full blur-3xl absolute -top-10 -left-10 animate-pulse" />
					<div className="w-72 h-72 bg-white rounded-full blur-3xl absolute -bottom-10 -right-10 animate-pulse" />
				</div>
				<div className="relative">
					<h1 className="text-4xl md:text-5xl font-bold tracking-tight">We're here to help</h1>
					<p className="mt-4 text-white/90 max-w-2xl">Find quick answers in our Help Center or reach out directly via WhatsApp or Email. Our team typically replies within a few hours.</p>
				</div>
			</div>

			{/* Cards */}
			<div className="grid gap-6 md:grid-cols-3">
				{/* Help Center */}
				<a href="#help-center" className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
					<div className="flex items-start gap-4">
						<div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600 transition-transform duration-300 group-hover:scale-110">
							{/* Lifebuoy icon */}
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
								<path fillRule="evenodd" d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm6.708 5.792a8.963 8.963 0 0 0-2.999-2l-1.23 2.461a6.466 6.466 0 0 1 2.163 1.441l2.066-1.902Zm-13.416 0 2.066 1.902a6.467 6.467 0 0 1 2.163-1.441l-1.23-2.46a8.963 8.963 0 0 0-2.999 1.999Zm13.416 9.416-2.066-1.902a6.466 6.466 0 0 1-2.163 1.441l1.23 2.46a8.963 8.963 0 0 0 2.999-1.999Zm-13.416 0a8.963 8.963 0 0 0 2.999 2l1.23-2.461a6.467 6.467 0 0 1-2.163-1.441L5.292 16.708ZM12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z" clipRule="evenodd" />
							</svg>
						</div>
						<div>
							<h3 className="text-lg font-semibold">Help Center</h3>
							<p className="mt-1 text-gray-600">Browse FAQs, troubleshooting guides, and step-by-step tutorials.</p>
							<p className="mt-3 text-sm text-blue-600 group-hover:underline">Explore articles</p>
						</div>
					</div>
					<div className="absolute inset-x-0 bottom-0 h-1 scale-x-0 bg-gradient-to-r from-blue-600 to-indigo-600 transition-transform duration-300 group-hover:scale-x-100" />
				</a>

				{/* WhatsApp */}
				<a href="https://wa.me/+8801320620647?text=Hi%20CyberLoomIT%2C%20I%20need%20help" target="_blank" rel="noopener noreferrer" className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
					<div className="flex items-start gap-4">
						<div className="shrink-0 rounded-xl bg-green-50 p-3 text-green-600 transition-transform duration-300 group-hover:scale-110">
							{/* WhatsApp icon */}
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
								<path d="M20.52 3.48A11.94 11.94 0 0 0 12.01 0C5.4 0 .02 5.38.02 12c0 2.11.55 4.18 1.59 6.01L0 24l6.19-1.6A11.93 11.93 0 0 0 12 24c6.62 0 12-5.38 12-12 0-3.19-1.24-6.18-3.48-8.52ZM12 21.46c-1.94 0-3.82-.51-5.47-1.48l-.39-.23-3.67.95.98-3.58-.26-.41A9.42 9.42 0 0 1 2.55 12C2.55 6.8 6.8 2.55 12 2.55S21.45 6.8 21.45 12 17.2 21.46 12 21.46Zm5.32-6.11c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.19.3-.77.97-.95 1.17-.18.2-.35.22-.66.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.46-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.66-1.62-.9-2.22-.24-.58-.48-.5-.66-.51h-.56c-.2 0-.53.08-.8.38-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.06 2.85 1.2 3.04.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.62.71.22 1.35.19 1.86.11.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.12-.26-.2-.56-.35Z" />
							</svg>
						</div>
						<div>
							<h3 className="text-lg font-semibold">WhatsApp</h3>
							<p className="mt-1 text-gray-600">Chat with our support team on WhatsApp for quick assistance.</p>
							<p className="mt-3 text-sm text-green-600 group-hover:underline">Start a chat</p>
						</div>
					</div>
					<div className="absolute inset-x-0 bottom-0 h-1 scale-x-0 bg-gradient-to-r from-green-600 to-emerald-600 transition-transform duration-300 group-hover:scale-x-100" />
				</a>

				{/* Email */}
				<a href="mailto:info@cyberloomittechnologies.com?subject=Support%20Request" className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
					<div className="flex items-start gap-4">
						<div className="shrink-0 rounded-xl bg-purple-50 p-3 text-purple-600 transition-transform duration-300 group-hover:scale-110">
							{/* Email icon */}
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
								<path d="M1.5 6.75A2.25 2.25 0 0 1 3.75 4.5h16.5A2.25 2.25 0 0 1 22.5 6.75v10.5A2.25 2.25 0 0 1 20.25 19.5H3.75A2.25 2.25 0 0 1 1.5 17.25V6.75Zm2.7-.75a.75.75 0 0 0-.525 1.282l7.5 6.75a.75.75 0 0 0 1.05 0l7.5-6.75A.75.75 0 0 0 19.95 6H4.2Z" />
							</svg>
						</div>
						<div>
							<h3 className="text-lg font-semibold">Email</h3>
							<p className="mt-1 text-gray-600">Prefer email? Send us the details and we'll get back soon.</p>
							<p className="mt-3 text-sm text-purple-600 group-hover:underline">Send an email</p>
						</div>
					</div>
					<div className="absolute inset-x-0 bottom-0 h-1 scale-x-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 transition-transform duration-300 group-hover:scale-x-100" />
				</a>
			</div>

			{/* Help Center anchor content */}
			<div id="help-center" className="mt-16">
				<h2 className="text-2xl font-bold">Help Center</h2>
				<p className="mt-2 text-gray-600">Check out common topics below. We're continuously adding more guides.</p>
				<div className="mt-6 grid gap-4 md:grid-cols-2">
					<div className="rounded-xl border border-gray-200 p-5 transition-all duration-300 hover:shadow-lg">
						<h3 className="font-semibold">Getting Started</h3>
						<p className="mt-1 text-gray-600">Account setup, onboarding, and your first project checklist.</p>
					</div>
					<div className="rounded-xl border border-gray-200 p-5 transition-all duration-300 hover:shadow-lg">
						<h3 className="font-semibold">Billing & Invoices</h3>
						<p className="mt-1 text-gray-600">Payment methods, invoices, and subscriptions.</p>
					</div>
					<div className="rounded-xl border border-gray-200 p-5 transition-all duration-300 hover:shadow-lg">
						<h3 className="font-semibold">Projects & Support</h3>
						<p className="mt-1 text-gray-600">How we manage projects and communication best practices.</p>
					</div>
					<div className="rounded-xl border border-gray-200 p-5 transition-all duration-300 hover:shadow-lg">
						<h3 className="font-semibold">Security & Privacy</h3>
						<p className="mt-1 text-gray-600">Your data protection and privacy options.</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default HelpPage;
