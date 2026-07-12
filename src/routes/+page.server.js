import { prisma } from '$lib/server/db.js';

export async function load() {
	const [playerCount, tournamentCount, ongoing] = await Promise.all([
		prisma.player.count(),
		prisma.tournament.count(),
		prisma.tournament.findMany({ where: { status: 'ongoing' } })
	]);

	return { playerCount, tournamentCount, ongoingCount: ongoing.length };
}
