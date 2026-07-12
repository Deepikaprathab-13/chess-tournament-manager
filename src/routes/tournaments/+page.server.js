import { prisma } from '$lib/server/db.js';
import { fail } from '@sveltejs/kit';

export async function load() {
	const tournaments = await prisma.tournament.findMany({
		orderBy: { createdAt: 'desc' },
		include: { _count: { select: { players: true, matches: true } } }
	});
	return { tournaments };
}

export const actions = {
	create: async ({ request }) => {
		const form = await request.formData();
		const name = form.get('name')?.toString().trim();
		const date = form.get('date')?.toString();

		if (!name) return fail(400, { error: 'Tournament name is required' });

		await prisma.tournament.create({
			data: { name, date: date ? new Date(date) : new Date() }
		});
		return { success: true };
	},

	delete: async ({ request }) => {
		const form = await request.formData();
		const id = Number(form.get('id'));
		await prisma.tournament.delete({ where: { id } });
		return { success: true };
	}
};
