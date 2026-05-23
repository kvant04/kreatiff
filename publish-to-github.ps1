# Publish Kreatiff site to GitHub (kvant04)
$ErrorActionPreference = "Stop"
$gh = "${env:ProgramFiles}\GitHub CLI\gh.exe"
$repo = "kreatiff"
Set-Location $PSScriptRoot

if (-not (Test-Path $gh)) {
    Write-Host "Install GitHub CLI: winget install GitHub.cli" -ForegroundColor Yellow
    exit 1
}

$prevEap = $ErrorActionPreference
$ErrorActionPreference = "SilentlyContinue"
& $gh auth status *> $null
$loggedIn = ($LASTEXITCODE -eq 0)
$ErrorActionPreference = $prevEap

if (-not $loggedIn) {
    Write-Host "Sign in to GitHub (browser will open)..." -ForegroundColor Cyan
    & $gh auth login -h github.com -p https -w
}

$hasOrigin = $false
git remote get-url origin 2>$null | Out-Null
if ($LASTEXITCODE -eq 0) { $hasOrigin = $true }

if ($hasOrigin) {
    git remote set-url origin "https://github.com/kvant04/$repo.git"
} else {
    git remote add origin "https://github.com/kvant04/$repo.git"
}

Write-Host "Creating repo kvant04/$repo and pushing..." -ForegroundColor Cyan
& $gh repo create $repo --public --source=. --remote=origin --push

Write-Host ""
Write-Host "Done: https://github.com/kvant04/$repo" -ForegroundColor Green
Write-Host "Enable site: repo Settings - Pages - branch main - root folder"
