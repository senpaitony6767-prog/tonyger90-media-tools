# TONYGER90 MEDIA TOOLS

## Features
- Modern Light responsive UI
- Instagram Reel URL validation + open original post
- YouTube video/Shorts URL validation + open original page
- Upload your own/authorized video and convert it to MP3 (192 kbps)
- 100 MB upload limit and temporary-file cleanup

## Requirements
- Node.js 18 or newer
- Internet connection for installing packages

## Run locally
1. Extract this folder.
2. Open a terminal in the folder.
3. Run `npm install`
4. Run `npm start`
5. Open `http://localhost:3000`

## Deploy
Deploy this as a Node.js web service on a host that supports running a Node server and FFmpeg binaries. Set the start command to `npm start`. A static-only host such as basic Netlify hosting cannot run this Express/FFmpeg backend by itself. For Netlify, the conversion endpoint must be rebuilt as a serverless function with an FFmpeg-compatible runtime or use a separate backend service.

## Important platform note
The Instagram and YouTube panels intentionally validate and open the original platform URLs; they do not scrape, rip, or bypass platform download restrictions. For your own YouTube uploads, use YouTube Studio's download feature. For Instagram, use in-app download/share options where available. Only convert media you own or have permission to process.

## Production hardening
For public deployment, add HTTPS, request rate limiting, upload quotas, malware scanning, server-side MIME/file signature checks, and a reverse-proxy request timeout. Do not expose this backend without these protections.
