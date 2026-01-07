# Healthcare Platform Server Starter Script

Write-Host "🚀 Starting Healthcare Platform Servers..." -ForegroundColor Cyan

# Check if MongoDB is running
Write-Host "\n🔍 Checking MongoDB connection..." -ForegroundColor Yellow
node check-mongodb.js

if ($LASTEXITCODE -ne 0) {
    Write-Host "\n❌ MongoDB connection failed. Please start MongoDB before continuing." -ForegroundColor Red
    exit 1
}

# Start backend server in a new window
Write-Host "\n🔧 Starting backend server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd ./backend && npm run dev"

# Wait for backend to start
Write-Host "Waiting for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Check if backend is running
Write-Host "Checking if backend is running..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/health" -Method Get -ErrorAction Stop
    Write-Host "✅ Backend is running: $($response.message)" -ForegroundColor Green
} catch {
    Write-Host "\n❌ Backend failed to start. Please check the backend window for errors." -ForegroundColor Red
    Write-Host "You can try starting it manually with: cd ./backend && npm run dev" -ForegroundColor Yellow
}

# Start frontend server in a new window
Write-Host "\n🎨 Starting frontend server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd ./frontend && npm start"

Write-Host "\n🌟 Servers are starting up!" -ForegroundColor Green
Write-Host "- Backend will be available at: http://localhost:5000" -ForegroundColor Cyan
Write-Host "- Frontend will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "\nℹ️ You can close this window, but keep the server windows open." -ForegroundColor Yellow
