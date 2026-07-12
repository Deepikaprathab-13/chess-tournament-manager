<script>
	import { enhance } from '$app/forms';
	export let data;
	export let form;
</script>

<h1>Players</h1>
<p class="muted">Manage tournament players (CRUD)</p>

<div class="card">
	<h2>Add Player</h2>
	<form method="POST" action="?/create" use:enhance>
		<div class="row">
			<div class="field">
				<label for="name">Name</label>
				<input id="name" name="name" required placeholder="Player name" />
			</div>
			<div class="field">
				<label for="email">Email (optional)</label>
				<input id="email" name="email" type="email" placeholder="email@example.com" />
			</div>
			<div class="field">
				<label for="rating">Rating</label>
				<input id="rating" name="rating" type="number" value="1200" style="width:100px" />
			</div>
			<button type="submit">Add Player</button>
		</div>
		{#if form?.error}
			<p style="color:var(--danger)">{form.error}</p>
		{/if}
	</form>
</div>

<div class="card">
	<h2>All Players ({data.players.length})</h2>
	{#if data.players.length === 0}
		<p class="muted">No players yet. Add one above.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>Name</th>
					<th>Email</th>
					<th>Rating</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#each data.players as p}
					<tr>
						<td>{p.name}</td>
						<td class="muted">{p.email ?? '-'}</td>
						<td>{p.rating}</td>
						<td class="actions">
							<a href="/players/{p.id}">Edit</a>
							<form method="POST" action="?/delete" use:enhance>
								<input type="hidden" name="id" value={p.id} />
								<button type="submit" class="danger" style="padding:4px 10px">Delete</button>
							</form>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>
