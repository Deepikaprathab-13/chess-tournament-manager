import { prisma } from './db.js';

// Fisher-Yates shuffle
function shuffle(arr) {
	const a = [...arr];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/**
 * Generates one round of random matches for a tournament.
 * - Randomly pairs all players in the tournament.
 * - If odd number of players, one gets a random "bye" (auto win).
 * - Randomly picks a winner for every match.
 * - Saves matches + updates points/wins/losses.
 */
export async function generateRandomRound(tournamentId) {
	const tournament = await prisma.tournament.findUnique({
		where: { id: tournamentId },
		include: { players: { include: { player: true } } }
	});

	if (!tournament) throw new Error('Tournament not found');
	if (tournament.players.length < 2) {
		throw new Error('Add at least 2 players to the tournament before starting a round');
	}

	const round = tournament.currentRound + 1;
	const shuffled = shuffle(tournament.players);

	const matchesToCreate = [];

	for (let i = 0; i < shuffled.length; i += 2) {
		const p1 = shuffled[i];
		const p2 = shuffled[i + 1];

		if (!p2) {
			// Odd one out gets a bye -> automatic win
			matchesToCreate.push({
				tournamentId,
				round,
				player1Id: p1.playerId,
				player2Id: null,
				winnerId: p1.playerId
			});
			continue;
		}

		// Randomly select the winner between the two players
		const winnerId = Math.random() < 0.5 ? p1.playerId : p2.playerId;

		matchesToCreate.push({
			tournamentId,
			round,
			player1Id: p1.playerId,
			player2Id: p2.playerId,
			winnerId
		});
	}

	await prisma.$transaction(async (tx) => {
		for (const m of matchesToCreate) {
			await tx.match.create({ data: m });

			// Update points/wins/losses for whoever played
			await tx.tournamentPlayer.update({
				where: { tournamentId_playerId: { tournamentId, playerId: m.winnerId } },
				data: { points: { increment: 1 }, wins: { increment: 1 } }
			});

			const loserId =
				m.player2Id && m.winnerId === m.player1Id
					? m.player2Id
					: m.player2Id && m.winnerId === m.player2Id
						? m.player1Id
						: null;

			if (loserId) {
				await tx.tournamentPlayer.update({
					where: { tournamentId_playerId: { tournamentId, playerId: loserId } },
					data: { losses: { increment: 1 } }
				});
			}
		}

		await tx.tournament.update({
			where: { id: tournamentId },
			data: { currentRound: round, status: 'ongoing' }
		});
	});

	return round;
}

/** Returns standings sorted by points desc (ties broken by wins). */
export async function getStandings(tournamentId) {
	const rows = await prisma.tournamentPlayer.findMany({
		where: { tournamentId },
		include: { player: true }
	});

	return rows.sort((a, b) => b.points - a.points || b.wins - a.wins);
}
