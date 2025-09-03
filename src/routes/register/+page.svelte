<script lang="ts">
	export let form;
</script>

<h1 class="mb-4 text-xl font-bold">Register</h1>

<form method="POST">
	<input type="email" name="email" placeholder="Email" required class="border p-2" />
	<input type="password" name="password" placeholder="Password" required class="border p-2" />
	<button type="submit" class="bg-blue-500 px-4 py-2 text-white">Register</button>

	{#if form?.error}
		<p class="text-red-500">{form.error}</p>
	{/if}
</form>

<div class="mt-4">
	<p class="text-sm text-gray-600">Sudah punya akun?</p>
	<a href="/login" class="text-blue-500 hover:underline">Login</a>
</div>
