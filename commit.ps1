$ErrorActionPreference = "Stop"
Set-Location -LiteralPath "C:\Users\Gabriel PC\Desktop\product-manager"
$env:PATH = "C:\Program Files\Git\bin;" + $env:PATH
git config user.name "BlackboxAI"
git config user.email "blackboxai@example.com"
git add .
git commit -m "Initial commit"
Write-Host "Commit successful!"
