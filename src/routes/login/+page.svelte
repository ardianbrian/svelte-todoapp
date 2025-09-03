<script>
	export let form;
</script>

<h1 class="mb-4 text-xl font-bold">Login</h1>

<form method="POST">
	<input type="email" name="email" placeholder="Email" required class="border p-2" />
	<input type="password" name="password" placeholder="Password" required class="border p-2" />
	<button type="submit" class="bg-green-500 px-4 py-2 text-white">Login</button>

	{#if form?.error}
		<p class="text-red-500">{form.error}</p>
	{/if}
</form>

<div class="mt-4">
	<p class="text-sm text-gray-600">Belum punya akun?</p>
	<a href="/register" class="text-blue-500 hover:underline">Register</a>
</div>
