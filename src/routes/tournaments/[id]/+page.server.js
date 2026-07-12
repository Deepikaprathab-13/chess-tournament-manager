import { prisma } from '$lib/server/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { generateRandomRound, getStandings } from '$lib/server/matchmaking.js';

export async function load({ params }) {
	const tournamentId = Number(params.id);

	const tournament = await prisma.tournament.findUnique({
		where: { id: tournamentId }
	});
	if (!tournament) throw redirect(303, '/tournaments');

	const [allPlayers, standings, matches] = await Promise.all([
		prisma.player.findMany({ orderBy: { name: 'asc' } }),
		getStandings(tournamentId),
		prisma.match.findMany({
			where: { tournamentId },
			include: { player1: true, player2: true, winner: true },
			orderBy: [{ round: 'desc' }, { id: 'asc' }]
		})
	]);

	const enrolledIds = new Set(standings.map((s) => s.playerId));
	const availablePlayers = allPlayers.filter((p) => !enrolledIds.has(p.id));

	return { tournament, standings, matches, availablePlayers };
}

export const actions = {
	addPlayer: async ({ request, params }) => {
		const tournamentId = Number(params.id);
		const form = await request.formData();
		const playerId = Number(form.get('playerId'));

		if (!playerId) return fail(400, { error: 'Select a player' });

		await prisma.tournamentPlayer.create({
			data: { tournamentId, playerId }
		});
		return { success: true };
	},

	removePlayer: async ({ request, params }) => {
		const tournamentId = Number(params.id);
		const form = await request.formData();
		const playerId = Number(form.get('playerId'));

		await prisma.tournamentPlayer.delete({
			where: { tournamentId_playerId: { tournamentId, playerId } }
		});
		return { success: true };
	},

	startRound: async ({ params }) => {
		const tournamentId = Number(params.id);
		try {
			await generateRandomRound(tournamentId);
		} catch (e) {
			return fail(400, { error: e.message });
		}
		return { success: true };
	},

	complete: async ({ params }) => {
		const tournamentId = Number(params.id);
		await prisma.tournament.update({
			where: { id: tournamentId },
			data: { status: 'completed' }
		});
		return { success: true };
	}
};
