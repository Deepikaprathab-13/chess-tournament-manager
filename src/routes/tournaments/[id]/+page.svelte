<script>
	import { enhance } from '$app/forms';
	export let data;
	export let form;

	$: top3 = data.standings.slice(0, 3);
</script>

<h1>{data.tournament.name}</h1>
<span class="pill {data.tournament.status}">{data.tournament.status}</span>
<span class="muted">— Round {data.tournament.currentRound}</span>

{#if form?.error}
	<p class="card" style="color:var(--danger); border-color:var(--danger)">{form.error}</p>
{/if}

<div class="card">
	<h2>Add Player to Tournament</h2>
	{#if data.availablePlayers.length === 0}
		<p class="muted">All players are already added, or no players exist yet. <a href="/players">Add players here.</a></p>
	{:else}
		<form method="POST" action="?/addPlayer" use:enhance class="row">
			<div class="field">
				<label for="playerId">Player</label>
				<select id="playerId" name="playerId" required>
					{#each data.availablePlayers as p}
						<option value={p.id}>{p.name}</option>
					{/each}
				</select>
			</div>
			<button type="submit">Add to Tournament</button>
		</form>
	{/if}
</div>

<div class="card">
	<h2>Standings ({data.standings.length} players)</h2>
	{#if data.standings.length === 0}
		<p class="muted">No players added yet.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>#</th>
					<th>Player</th>
					<th>Points</th>
					<th>W</th>
					<th>L</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#each data.standings as s, i}
					<tr>
						<td class={i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : ''}>
							{i + 1}
						</td>
						<td>{s.player.name}</td>
						<td>{s.points}</td>
						<td>{s.wins}</td>
						<td>{s.losses}</td>
						<td>
							<form method="POST" action="?/removePlayer" use:enhance>
								<input type="hidden" name="playerId" value={s.playerId} />
								<button type="submit" class="danger" style="padding:4px 10px">Remove</button>
							</form>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}

	<div class="row" style="margin-top:16px">
		<form method="POST" action="?/startRound" use:enhance>
			<button type="submit">🎲 Start Random Round</button>
		</form>
		<form method="POST" action="?/complete" use:enhance>
			<button type="submit" class="secondary">Mark Tournament Completed</button>
		</form>
	</div>
</div>

{#if data.tournament.status === 'completed' && top3.length > 0}
	<div class="card">
		<h2>🏆 Final Ranking</h2>
		{#each top3 as s, i}
			<p class={i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : 'rank-3'}>
				{i + 1}. {s.player.name} — {s.points} pts
			</p>
		{/each}
	</div>
{/if}

<div class="card">
	<h2>Match History</h2>
	{#if data.matches.length === 0}
		<p class="muted">No matches played yet. Click "Start Random Round" above.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>Round</th>
					<th>Player 1</th>
					<th>Player 2</th>
					<th>Winner</th>
				</tr>
			</thead>
			<tbody>
				{#each data.matches as m}
					<tr>
						<td>{m.round}</td>
						<td>{m.player1.name}</td>
						<td>{m.player2 ? m.player2.name : '— (bye)'}</td>
						<td style="color:var(--accent-2); font-weight:600">{m.winner?.name ?? '-'}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>
