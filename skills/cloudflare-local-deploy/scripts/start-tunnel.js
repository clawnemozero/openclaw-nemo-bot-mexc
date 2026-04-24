#!/usr/bin/env node
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

function argValue(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : null;
}

async function main() {
  const port = argValue('--port') || process.env.PORT;
  const tunnelName = argValue('--tunnel-name') || process.env.TUNNEL_NAME;
  const url = argValue('--url');

  if (!port && !url) {
    console.error('Missing port or url. Provide --port <PORT> or --url <URL>.');
    process.exit(1);
  }

  // Kiểm tra cloudflared có tồn tại không
  try {
    await execAsync('which cloudflared');
    console.log('cloudflared found.');
  } catch (error) {
    console.error('Error: cloudflared not found. Please install it first.');
    console.error('See: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/tunnel-guide/');
    process.exit(1);
  }

  let command = 'cloudflared tunnel';
  if (url) {
    command += ` --url ${url}`;
  } else {
    command += ` --url http://localhost:${port}`;
  }

  if (tunnelName) {
    command += ` run ${tunnelName}`;
  }

  console.log(`Starting Cloudflare Tunnel with command: ${command}`);

  const child = exec(command);

  child.stdout.on('data', (data) => {
    process.stdout.write(data);
    // Tìm URL public trong output của cloudflared
    const match = data.toString().match(/(https?:\/\/[^\s]+\.trycloudflare\.com)/);
    if (match && match[1]) {
      console.log(`
==============================================
Cloudflare Tunnel Public URL: ${match[1]}
==============================================
`);
    }
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(data);
  });

  child.on('close', (code) => {
    console.log(`Cloudflare Tunnel exited with code ${code}`);
  });

  // Giữ cho script Node.js chạy vô thời hạn để tunnel không bị đóng
  process.stdin.resume();
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : String(err));
  process.exit(1);
});
