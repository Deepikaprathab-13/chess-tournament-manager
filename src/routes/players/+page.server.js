import { prisma } from '$lib/server/db.js';
import { fail } from '@sveltejs/kit';

export async function load() {
	const players = await prisma.player.findMany({ orderBy: { createdAt: 'desc' } });
	return { players };
}

export const actions = {
	create: async ({ request }) => {
		const form = await request.formData();
		const name = form.get('name')?.toString().trim();
		const email = form.get('email')?.toString().trim() || null;
		const rating = form.get('rating') ? Number(form.get('rating')) : 1200;

		if (!name) return fail(400, { error: 'Name is required' });

		await prisma.player.create({ data: { name, email, rating } });
		return { success: true };
	},

	delete: async ({ request }) => {
		const form = await request.formData();
		const id = Number(form.get('id'));
		await prisma.player.delete({ where: { id } });
		return { success: true };
	}
};
