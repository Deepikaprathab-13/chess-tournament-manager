<script>
	export let data;
</script>

<h1>Dashboard</h1>
<p class="muted">Chess Tournament Management System</p>

<div class="row" style="margin-top:20px">
	<div class="card" style="flex:1; text-align:center">
		<h2>{data.playerCount}</h2>
		<span class="muted">Players</span>
	</div>
	<div class="card" style="flex:1; text-align:center">
		<h2>{data.tournamentCount}</h2>
		<span class="muted">Tournaments</span>
	</div>
	<div class="card" style="flex:1; text-align:center">
		<h2>{data.ongoingCount}</h2>
		<span class="muted">Ongoing</span>
	</div>
</div>

<div class="card">
	<h2>Quick links</h2>
	<p><a href="/players">→ Manage Players</a></p>
	<p><a href="/tournaments">→ Manage Tournaments</a></p>
</div>
