import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { glob } from 'glob';
import { runQunitPuppeteer, printFailedTests } from 'node-qunit-puppeteer';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const root = resolve(__dirname, '..');

const testFiles = glob.sync('test/*.html', { cwd: root });
const CONCURRENCY = Math.max(1, Number(process.env.TEST_CONCURRENCY) || 4);
const ANSI_RED = '\x1b[31m';
const ANSI_GREEN = '\x1b[32m';
const ANSI_RESET = '\x1b[0m';
const isCI = process.env.CI === 'true' || process.env.CI === '1';
const puppeteerArgs = [
	'--allow-file-access-from-files',
	...( isCI ? [ '--no-sandbox', '--disable-setuid-sandbox' ] : [] )
];

const combinedResults = { passed: 0, failed: 0, total: 0, runtime: 0, errors: 0 };

// Create and start Vite server (root = project root)
const startServer = async () => {
	const server = await createServer({
		root,
		server: {
			port: 0
		},
	});
	await server.listen();

	const baseUrl = server.resolvedUrls?.local?.[0];
	if (!baseUrl) {
		throw new Error('Failed to determine Vite server URL');
	}
	return { server, baseUrl };
};

// Run tests with bounded concurrency
const runTests = async (baseUrl) => {
	if (testFiles.length === 0) {
		console.error('No test files found matching test/*.html');
		return 1;
	}

	const queue = [...testFiles];
	const worker = async () => {
		while (queue.length > 0) {
			const file = queue.shift();
			const qunitArgs = {
				targetUrl: new URL(file, baseUrl).href,
				timeout: 30000,
				redirectConsole: false,
				puppeteerArgs,
			};

			try {
				const result = await runQunitPuppeteer(qunitArgs);
				combinedResults.passed += result.stats.passed;
				combinedResults.failed += result.stats.failed;
				combinedResults.total += result.stats.total;
				combinedResults.runtime += result.stats.runtime;

				if (result.stats.failed > 0) {
					console.log(
						`${ANSI_RED}! ${file} [${result.stats.passed}/${result.stats.total}] in ${result.stats.runtime}ms${ANSI_RESET}`
					);
					// QUnit timeout failures may omit source, but the reporter calls source.trim().
					for (const module of Object.values(result.modules)) {
						for (const test of module.tests) {
							for (const log of test.log || []) {
								log.source ??= '';
							}
						}
					}
					printFailedTests(result, console);
				} else {
					console.log(
						`${ANSI_GREEN}✔ ${file} [${result.stats.passed}/${result.stats.total}] in ${result.stats.runtime}ms${ANSI_RESET}`
					);
				}
			} catch (error) {
				combinedResults.errors += 1;
				console.error(`Error running tests for ${file}:`, error);
			}
		}
	};

	await Promise.all(Array.from({ length: Math.min(CONCURRENCY, testFiles.length) }, () => worker()));

	console.log(
		`\n${combinedResults.passed}/${combinedResults.total} tests passed, ${combinedResults.failed} failed, ${combinedResults.errors} errors, ${combinedResults.runtime}ms runtime`
	);

	return combinedResults.failed > 0 || combinedResults.errors > 0 ? 1 : 0;
};

// Main execution
(async () => {
	let server;

	try {
		const startedServer = await startServer();
		server = startedServer.server;

		process.exitCode = await runTests(startedServer.baseUrl);
	} catch (error) {
		console.error('An error occurred:', error);
		process.exitCode = 1;
	} finally {
		if (server) {
			await server.close();
		}
	}
})();
