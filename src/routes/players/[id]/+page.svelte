<script>
	export let data;
	export let form;
</script>

<h1>Edit Player</h1>

<div class="card">
	<form method="POST" action="?/update">
		<div class="field">
			<label for="name">Name</label>
			<input id="name" name="name" required value={data.player.name} />
		</div>
		<div class="field">
			<label for="email">Email</label>
			<input id="email" name="email" type="email" value={data.player.email ?? ''} />
		</div>
		<div class="field">
			<label for="rating">Rating</label>
			<input id="rating" name="rating" type="number" value={data.player.rating} />
		</div>
		{#if form?.error}
			<p style="color:var(--danger)">{form.error}</p>
		{/if}
		<div class="row">
			<button type="submit">Save Changes</button>
			<a href="/players" class="btn secondary" style="display:inline-block">Cancel</a>
		</div>
	</form>
</div>
