/**
 * PixelDev UI V2.0 — Universal 1080x1920 @ 60fps Canvas -> FFmpeg Renderer
 * Produces crisp H.264 yuv420p MP4 + 48kHz stereo AAC audio + keyframe QC strip.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, execFileSync } = require('child_process');

const SRC_DIR = __dirname;
const EPISODE_DIR = path.resolve(SRC_DIR, '..');
const PUPPETEER_PATH = 'D:\\AI-Passive-Income\\06_Generators_And_Studios\\coding-shorts-generator\\node_modules\\puppeteer-core';
const CHROME_EXE = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PYTHON_EXE = 'C:\\Users\\Admin\\AppData\\Local\\Programs\\Python\\Python312\\python.exe';

const puppeteer = require(PUPPETEER_PATH);

const FPS = 60;
const DURATION_SEC = 28.0;
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS);

function getMime(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') return 'text/html; charset=utf-8';
  if (ext === '.js' || ext === '.mjs') return 'application/javascript; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  return 'application/octet-stream';
}

function startLocalServer(rootDir) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }
    const cleanRel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const target = path.join(rootDir, cleanRel);
    if (!target.startsWith(rootDir) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': getMime(target) });
    fs.createReadStream(target).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

async function main() {
  const tempWav = path.join(SRC_DIR, 'temp_sfx.wav');
  const finalMp4 = path.join(EPISODE_DIR, 'Final.mp4');
  const thumbPng = path.join(EPISODE_DIR, 'Thumbnail.png');
  const checksDir = path.join(EPISODE_DIR, 'Checks');
  fs.mkdirSync(checksDir, { recursive: true });

  console.log('1) Synthesizing 48kHz procedural stereo SFX...');
  execFileSync(PYTHON_EXE, [path.join(SRC_DIR, 'audio_synth.py')], { stdio: 'inherit' });

  console.log(`2) Rendering ${TOTAL_FRAMES} frames @ ${FPS}fps (1080x1920) from HTML5 Canvas...`);
  const { server, baseUrl } = await startLocalServer(SRC_DIR);
  const browser = await puppeteer.launch({
    executablePath: CHROME_EXE,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/index.html?render=1`, { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => window.__ready === true);

  const inspectTimes = [
    { label: '01_open_0s', t: 0.05 },
    { label: '02_crash_1.55s', t: 1.55 },
    { label: '03_skid_2.3s', t: 2.3 },
    { label: '04_bolt_6.15s', t: 6.15 },
    { label: '05_jump_9.4s', t: 9.4 },
    { label: '06_slide_10.75s', t: 10.75 },
    { label: '07_spring_13.6s', t: 13.6 },
    { label: '08_files_14.7s', t: 14.7 },
    { label: '09_robo_tap_19.25s', t: 19.25 },
    { label: '10_granted_21.2s', t: 21.2 },
    { label: '11_denied_shock_25.6s', t: 25.6 },
    { label: '12_teaser_27.1s', t: 27.1 }
  ];

  // Capture crisp individual inspection PNGs at key storyboard timestamps
  for (const kf of inspectTimes) {
    await page.evaluate((curT) => window.__renderAt(curT), kf.t);
    await page.screenshot({
      path: path.join(checksDir, `${kf.label}.png`),
      type: 'png'
    });
  }

  await page.evaluate(() => window.__renderAt(6.15));
  await page.screenshot({ path: thumbPng, type: 'png' });

  if (process.argv.includes('--preview-only')) {
    await browser.close();
    server.close();
    if (fs.existsSync(tempWav)) fs.unlinkSync(tempWav);
    console.log('✓ Preview keyframes + Thumbnail saved to Checks/ for visual review.');
    return;
  }

  const ffmpeg = spawn(
    'ffmpeg',
    [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'mjpeg',
      '-r', String(FPS),
      '-i', 'pipe:0',
      '-i', tempWav,
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '17',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-pix_fmt', 'yuv420p',
      '-color_range', 'tv',
      '-colorspace', 'bt709',
      '-color_primaries', 'bt709',
      '-color_trc', 'bt709',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-ar', '48000',
      '-ac', '2',
      '-shortest',
      '-movflags', '+faststart',
      finalMp4
    ],
    { stdio: ['pipe', 'pipe', 'pipe'] }
  );

  let ffmpegErr = '';
  ffmpeg.stderr.on('data', (d) => { ffmpegErr += d.toString(); });

  const startMs = Date.now();
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;
    await page.evaluate((curT) => window.__renderAt(curT), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 94 });
    ffmpeg.stdin.write(buf);
    if (f % 120 === 0 || f === TOTAL_FRAMES - 1) {
      const pct = Math.round(((f + 1) / TOTAL_FRAMES) * 100);
      const elapsed = ((Date.now() - startMs) / 1000).toFixed(1);
      console.log(`Frame ${f + 1}/${TOTAL_FRAMES} (${pct}%) - ${elapsed}s`);
    }
  }

  ffmpeg.stdin.end();
  const exitCode = await new Promise((resolve) => ffmpeg.on('close', resolve));
  await browser.close();
  server.close();

  if (fs.existsSync(tempWav)) fs.unlinkSync(tempWav);
  if (exitCode !== 0) {
    console.error('FFmpeg failed:', ffmpegErr);
    process.exit(1);
  }

  console.log(`✓ Rendered Final.mp4 cleanly: ${finalMp4}`);
  console.log(`✓ Saved Thumbnail.png: ${thumbPng}`);
}

main().catch((err) => {
  console.error('Render error:', err);
  process.exit(1);
});
