import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const omp = Bun.which(process.env.OMP_ZH_TEST_BIN ?? 'omp');
assert(omp, 'omp 19.4.9 is required on PATH (or set OMP_ZH_TEST_BIN)');
const fixture = await mkdtemp(join(tmpdir(), 'omp-zh-'));
try {
  const home = join(fixture, 'home');
  const agent = join(fixture, 'agent');
  const project = join(fixture, 'project');
  const reportPath = join(fixture, 'report.json');
  await Promise.all([mkdir(home), mkdir(agent), mkdir(project)]);
  // A static loopback provider meets the headless CLI's model selection requirement.
  // The subprocess has closed stdin and no prompts or user credentials in its environment.
  await Promise.all([
    Bun.write(join(agent, 'models.yml'), `providers:
  omp-zh-test:
    api: openai-completions
    baseUrl: http://127.0.0.1:1/v1
    apiKey: omp-zh-fixture-model-key
    models:
      - id: fixture
`),
    Bun.write(join(agent, 'config.yml'), `auth:
  encrypt: false
hindsight:
  apiUrl: http://127.0.0.1:1
  apiToken: omp-zh-fixture-stored-token
`),
  ]);
  const env = {
    PATH: process.env.PATH ?? '',
    HOME: home,
    USERPROFILE: home,
    XDG_CONFIG_HOME: join(home, 'config'),
    XDG_CACHE_HOME: join(home, 'cache'),
    XDG_DATA_HOME: join(home, 'data'),
    XDG_STATE_HOME: join(home, 'state'),
    PI_CODING_AGENT_DIR: agent,
    NO_COLOR: '1',
    TERM: 'dumb',
    CI: '1',
    HINDSIGHT_API_TOKEN: 'omp-zh-fixture-environment-token',
    OMP_ZH_TEST_REPORT: reportPath,
  };
  const capture = async (args: string[]) => {
    const child = Bun.spawn([omp, ...args], {
      cwd: project,
      env,
      stdin: 'ignore',
      stdout: 'pipe',
      stderr: 'pipe',
      signal: AbortSignal.timeout(20_000),
    });
    const [exitCode, stdout, stderr] = await Promise.all([
      child.exited, new Response(child.stdout).text(), new Response(child.stderr).text(),
    ]);
    assert.equal(exitCode, 0, `omp ${args[0]} exited with ${exitCode}\n${stdout}${stderr}`);
    return { stdout, stderr };
  };
  const version = (await capture(['--version'])).stdout.trim();
  assert.match(version, /^(?:omp\/)?19\.4\.9$/, `installed host version: ${version}`);
  await capture(['plugin', 'link', join(import.meta.dir, '..')]);
  const { stdout, stderr } = await capture([
    '--print', '--no-session', '--no-extensions', '--no-skills', '--model', 'omp-zh-test/fixture',
    '--extension', join(import.meta.dir, '..', 'index.ts'),
    '--extension', join(import.meta.dir, 'host.ts'),
  ]);
  const file = Bun.file(reportPath);
  assert(await file.exists(), `omp did not run the integration extension\n${stdout}${stderr}`);
  const result: unknown = await file.json();
  assert(result && typeof result === 'object', 'invalid host test report');
  if ('audit' in result && result.audit && typeof result.audit === 'object') {
    const audit = result.audit;
    assert('registered' in audit && 'settingsWithUi' in audit && 'fields' in audit && 'missing' in audit && Array.isArray(audit.missing));
    console.log(`已盘点 ${audit.registered} 个注册项、${audit.settingsWithUi} 个界面项、${audit.fields} 处文案。`);
    if (audit.missing.length > 0) {
      console.error(`未翻译注册文案 ${audit.missing.length} 项\n${audit.missing.map(item => `  ${item}`).join('\n')}`);
      process.exitCode = 1;
    }
  }
  if ('error' in result) throw new Error(`Hosted settings test failed\n${result.error}`);
  assert('audit' in result, 'missing registry audit');
  if (!process.exitCode) console.log(`${version} 原生设置集成验证通过。`);
} finally {
  await rm(fixture, { recursive: true, force: true });
}
