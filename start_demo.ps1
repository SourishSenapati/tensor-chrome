Write-Host "Spinning up SpectraChromatix..."
Write-Host "---------------------------------"

# Start static file server for HTML projects using Node.js instead of Python
Write-Host "1. Starting Local Server for Project Titan (Port 8080)..."
Start-Process npx -ArgumentList "serve -p 8080" -WorkingDirectory "d:\PROJECT\berger paints" -WindowStyle Minimized

# Start Emulsion SCADA API
Write-Host "2. Starting Emulsion SCADA Backend (Port 3001)..."
Start-Process node -ArgumentList "server.js" -WorkingDirectory "d:\PROJECT\berger paints\enterprise_apps\emulsion_scada\backend" -WindowStyle Minimized

# Start Neural Color Engine API
Write-Host "3. Starting Neural Color Engine Backend (Port 3002)..."
Start-Process node -ArgumentList "server.js" -WorkingDirectory "d:\PROJECT\berger paints\enterprise_apps\neural_color_engine\backend" -WindowStyle Minimized

# Start MES Nexus Frontend
Write-Host "4. Starting MES Nexus React App (Port 5173)..."
Start-Process npm -ArgumentList "run dev" -WorkingDirectory "d:\PROJECT\berger paints\enterprise_apps\mes_nexus\frontend" -WindowStyle Minimized

# Start the Master API Gateway
Write-Host "5. Starting SpectraChromatix Hub Gateway (Port 3000)..."
Start-Process npm -ArgumentList "start" -WorkingDirectory "d:\PROJECT\berger paints\gateway" -WindowStyle Minimized

Write-Host "All nodes initializing. Waiting 5 seconds..."
Start-Sleep -Seconds 5

Write-Host "Opening Unified Hub..."
Start-Process "http://localhost:3000/demo_dashboard.html"
