<script lang="ts">
	import { goto } from '$app/navigation';
	
	let username = '';
	let password = '';
	let loading = false;
	let error = '';

	async function handleLogin() {
		loading = true;
		error = '';

		try {
			const response = await fetch('/api/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ username, password })
			});

			const data = await response.json();

			if (data.success) {
				// Store token in localStorage
				localStorage.setItem('authToken', data.token);
				// Redirect to admin page
				goto('/admin');
			} else {
				error = data.message || 'Login failed';
			}
		} catch (err) {
			error = 'Network error. Please try again.';
		} finally {
			loading = false;
		}
	}

	function handleGitHubLogin() {
		console.log('GitHub login');
	}
</script>

<svelte:head>
	<title>Backoffice Login</title>
	<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="login-container">
	<!-- Left Side - Gradient Background -->
	<div class="left-panel">
		<!-- Logo -->
		<div class="logo">
			<div class="logo-box">
				<span class="logo-text">BO</span>
			</div>
		</div>
		
		<!-- Hero Text -->
		<div class="hero-content">
			<h1 class="hero-title">
				Deploy your services<br />in one click
			</h1>
		</div>
	</div>

	<!-- Right Side - Login Form -->
	<div class="right-panel">
		<div class="form-container">
			<!-- Title -->
			<h2 class="form-title">
				Backoffice Login
			</h2>

			<!-- Form -->
			<div class="form-content">
				<!-- Error Message -->
				{#if error}
					<div class="error-message">
						{error}
					</div>
				{/if}

				<!-- Username Input -->
				<input
					type="text"
					bind:value={username}
					placeholder="Username"
					class="form-input"
				/>

				<!-- Password Input -->
				<input
					type="password"
					bind:value={password}
					placeholder="Password"
					class="form-input"
				/>

				<!-- Login Button -->
				<button on:click={handleLogin} class="btn btn-primary" disabled={loading}>
					{#if loading}
						<svg class="btn-icon animate-spin" fill="none" viewBox="0 0 24 24">
							<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
							<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
						</svg>
						Logging in...
					{:else}
						<svg class="btn-icon" fill="currentColor" viewBox="0 0 20 20">
							<path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
						</svg>
						Login
					{/if}
				</button>

				<!-- Divider -->
				<div class="divider">
					<div class="divider-line"></div>
					<span class="divider-text">or</span>
					<div class="divider-line"></div>
				</div>

				<!-- GitHub Button -->
				<button on:click={handleGitHubLogin} class="btn btn-primary">
					<svg class="btn-icon" fill="currentColor" viewBox="0 0 20 20">
						<path fill-rule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clip-rule="evenodd" />
					</svg>
					Continue with GitHub
				</button>
			</div>

			<!-- Footer Text -->
			<div class="footer-text">
				<p>New users will automatically be signed up.</p>
				<p>
					You acknowledge that you have read and understood our
					<a href="/terms" class="footer-link">Terms of Service</a> and
					<a href="/privacy" class="footer-link">Privacy Policy</a>.
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.login-container {
		display: flex;
		min-height: 100vh;
		background-color: #000000;
		font-family: 'Inter', sans-serif;
	}

	.left-panel {
		display: none;
		width: 50%;
		position: relative;
		background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 50%, #000000 100%);
		color: white;
	}

	@media (min-width: 1024px) {
		.left-panel {
			display: flex;
		}
	}

	.logo {
		position: absolute;
		top: 2rem;
		left: 2rem;
	}

	.logo-box {
		width: 2.5rem;
		height: 2.5rem;
		background-color: white;
		border-radius: 0.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
	}

	.logo-text {
		color: #7c3aed;
		font-weight: bold;
		font-size: 1.25rem;
	}

	.hero-content {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		padding: 0 4rem;
	}

	.hero-title {
		font-size: 3rem;
		font-weight: bold;
		line-height: 1.2;
		max-width: 28rem;
	}

	.right-panel {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #0a0a0a;
		padding: 3rem 2rem;
	}

	@media (min-width: 1024px) {
		.right-panel {
			width: 50%;
		}
	}

	.form-container {
		width: 100%;
		max-width: 24rem;
	}

	.form-title {
		font-size: 1.875rem;
		font-weight: bold;
		color: white;
		margin-bottom: 2rem;
		text-align: center;
	}

	.form-content {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.form-input {
		width: 100%;
		padding: 0.75rem 1rem;
		background-color: #1f2937;
		border: 1px solid #4b5563;
		border-radius: 0.5rem;
		color: white;
		font-size: 1rem;
		transition: all 0.2s;
	}

	.form-input::placeholder {
		color: #9ca3af;
	}

	.form-input:focus {
		outline: none;
		border-color: #7c3aed;
		box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
	}

	.error-message {
		background-color: #dc2626;
		color: white;
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		font-size: 0.875rem;
		text-align: center;
	}

	.animate-spin {
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	.btn {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.75rem 1rem;
		border: none;
		border-radius: 0.5rem;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.btn-primary {
		background-color: #7c3aed;
		color: white;
	}

	.btn-primary:hover {
		background-color: #6d28d9;
	}

	.btn-icon {
		width: 1.25rem;
		height: 1.25rem;
		margin-right: 0.5rem;
	}

	.divider {
		display: flex;
		align-items: center;
		margin: 1rem 0;
	}

	.divider-line {
		flex: 1;
		height: 1px;
		background-color: #374151;
	}

	.divider-text {
		padding: 0 0.5rem;
		font-size: 0.875rem;
		color: #9ca3af;
	}

	.footer-text {
		margin-top: 2rem;
		text-align: center;
		font-size: 0.875rem;
		color: #9ca3af;
		line-height: 1.5;
	}

	.footer-text p {
		margin: 0.25rem 0;
	}

	.footer-link {
		color: #a78bfa;
		text-decoration: none;
	}

	.footer-link:hover {
		text-decoration: underline;
	}
</style>
