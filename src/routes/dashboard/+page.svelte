<script lang="ts">
	export let data;
	let todos = data.todos;
</script>

<div class="mx-auto max-w-xl p-6">
	<h1 class="mb-4 text-2xl font-bold">Dashboard - Todo App</h1>

	<!-- Tambah Todo -->
	<form action="?/add" method="POST" class="mb-4 flex gap-2">
		<input
			type="text"
			name="title"
			placeholder="Tambah todo baru..."
			class="flex-1 rounded border px-3 py-2"
		/>
		<button type="submit" class="rounded bg-blue-500 px-4 py-2 text-white">Add</button>
	</form>

	<!-- Daftar Todo -->
	<ul class="space-y-2">
		{#each todos as todo (todo.id)}
			<li class="flex items-center justify-between rounded border bg-white p-3 shadow-sm">
				<form action="?/toggle" method="post" class="flex items-center gap-2">
					<input type="hidden" name="id" value={todo.id} />
					<input type="hidden" name="completed" value={!todo.completed} />
					<input
						type="checkbox"
						checked={todo.completed}
						on:change={(e) => (e.currentTarget as HTMLInputElement).form?.submit()}
					/>
					<span class:line-through={todo.completed}>{todo.title}</span>
				</form>

				<form action="?/delete" method="post">
					<button class="flex items-center gap-1 text-red-500 transition-colors hover:text-red-700">
						<span class="text-sm">Delete</span>
					</button>
				</form>
			</li>
		{/each}
	</ul>
</div>

<style>
	.line-through {
		text-decoration: line-through;
	}
</style>
