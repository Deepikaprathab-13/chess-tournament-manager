<script>
	import { enhance } from '$app/forms';
	export let data;
	export let form;
</script>

<h1>Tournaments</h1>
<p class="muted">Manage tournaments (CRUD)</p>

<div class="card">
	<h2>Create Tournament</h2>
	<form method="POST" action="?/create" use:enhance>
		<div class="row">
			<div class="field">
				<label for="name">Tournament Name</label>
				<input id="name" name="name" required placeholder="e.g. Summer Chess Open" />
			</div>
			<div class="field">
				<label for="date">Date</label>
				<input id="date" name="date" type="date" />
			</div>
			<button type="submit">Create</button>
		</div>
		{#if form?.error}
			<p style="color:var(--danger)">{form.error}</p>
		{/if}
	</form>
</div>

<div class="card">
	<h2>All Tournaments ({data.tournaments.length})</h2>
	{#if data.tournaments.length === 0}
		<p class="muted">No tournaments yet. Create one above.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>Name</th>
					<th>Status</th>
					<th>Players</th>
					<th>Matches</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#each data.tournaments as t}
					<tr>
						<td><a href="/tournaments/{t.id}">{t.name}</a></td>
						<td><span class="pill {t.status}">{t.status}</span></td>
						<td>{t._count.players}</td>
						<td>{t._count.matches}</td>
						<td class="actions">
							<a href="/tournaments/{t.id}">Open</a>
							<form method="POST" action="?/delete" use:enhance>
								<input type="hidden" name="id" value={t.id} />
								<button type="submit" class="danger" style="padding:4px 10px">Delete</button>
							</form>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>
