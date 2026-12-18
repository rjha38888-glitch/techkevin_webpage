@echo off
cd /d "C:\Users\rjha3\.gemini\antigravity\scratch\kevinmarketing"
start "" "http://localhost:5173/"
call npm.cmd run dev -- --port 5173
