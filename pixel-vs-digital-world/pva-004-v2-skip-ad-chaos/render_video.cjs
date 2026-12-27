const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, execFileSync } = require('child_process');
const puppeteer = require('puppeteer-core');

const FPS = 60;
const DURATION_SEC = 25;
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS);

function getMime(f) {
  if (f.endsWith('.html')) return 'text/html; charset=utf-8';
  if (f.endsWith('.js') || f.endsWith('.mjs')) return 'application/javascript; charset=utf-8';
  return 'application/octet-stream';
}

async function main() {
  const dir = __dirname;
  const outDir = path.resolve(dir, '..');
  const wav = path.join(dir, 'temp_sfx.wav');
  execFileSync(process.env.PYTHON_EXE || 'python', [path.join(dir, 'audio_synth.py'), path.join(dir, 'events.json'), String(DURATION_SEC), wav], { stdio: 'inherit' });
  const srv = http.createServer((req, res) => {
    const u = (req.url || '/').split('?')[0];
    const target = path.join(dir, u === '/' ? 'index.html' : u.replace(/^\/+/, ''));
    if (!fs.existsSync(target)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': getMime(target) });
    fs.createReadStream(target).pipe(res);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const browser = await puppeteer.launch({ headless: 'new', executablePath: process.env.CHROME_EXE || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto('http://127.0.0.1:' + srv.address().port + '/index.html?render=1', { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => window.__ready === true);
  await page.evaluate(() => window.__renderAt(15.2));
  await page.screenshot({ path: path.join(outDir, 'Thumbnail.png'), type: 'png' });
  const ff = spawn('ffmpeg', [
    '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(FPS), '-i', 'pipe:0', '-i', wav,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
    '-shortest', '-movflags', '+faststart', path.join(outDir, 'Final.mp4')
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    await page.evaluate((t) => window.__renderAt(t), f / FPS);
    ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 93 }));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
  srv.close();
  if (fs.existsSync(wav)) fs.unlinkSync(wav);
}
main();
