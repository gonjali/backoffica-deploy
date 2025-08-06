/// <reference types="@sveltejs/kit" />

// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
		interface Locals {
			user?: {
				username: string;
				role: string;
				iat: number;
				exp: number;
			};
		}
	}
}

// Fix Chart.js module declaration
declare module 'chart.js/auto' {
	export const Chart: any;
	export default Chart;
}

export {};
