<script lang="ts">
	import '../app.css';
	export let data: { user: { id: number; email: string } | null };
</script>

<div class="min-h-screen bg-gray-100">
	<!-- Navbar global -->
	<header class="flex justify-between bg-white p-4 shadow">
		<a href="/" class="text-xl font-bold">MyApp</a>

		<nav class="flex items-center space-x-4">
			{#if data.user}
				<span class="text-gray-700">Hi, {data.user.email}</span>
				<form method="GET" action="/logout" class="inline">
					<button
						type="submit"
						class="rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
					>
						Logout
					</button>
				</form>
			{:else}
				<a href="/login" class="text-blue-500">Login</a>
				<a href="/register" class="text-blue-500">Register</a>
			{/if}
		</nav>
	</header>

	<!-- Konten halaman -->
	<main class="p-6">
		<slot />
	</main>

	<!-- Footer global -->
	<footer class="bg-gray-200 p-4 text-center">
		&copy; {new Date().getFullYear()} MyApp
	</footer>
</div>
