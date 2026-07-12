import { prisma } from '$lib/server/db.js';
import { fail, redirect } from '@sveltejs/kit';

export async function load({ params }) {
	const player = await prisma.player.findUnique({ where: { id: Number(params.id) } });
	if (!player) throw redirect(303, '/players');
	return { player };
}

export const actions = {
	update: async ({ request, params }) => {
		const form = await request.formData();
		const name = form.get('name')?.toString().trim();
		const email = form.get('email')?.toString().trim() || null;
		const rating = form.get('rating') ? Number(form.get('rating')) : 1200;

		if (!name) return fail(400, { error: 'Name is required' });

		await prisma.player.update({
			where: { id: Number(params.id) },
			data: { name, email, rating }
		});

		throw redirect(303, '/players');
	}
};
