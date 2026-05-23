# Публикация сайта на GitHub (аккаунт kvant04)
$ErrorActionPreference = "Stop"
$gh = "${env:ProgramFiles}\GitHub CLI\gh.exe"
$repo = "kreatiff"
Set-Location $PSScriptRoot

if (-not (Test-Path $gh)) {
    Write-Host "Установите GitHub CLI: winget install GitHub.cli" -ForegroundColor Yellow
    exit 1
}

& $gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Войдите в GitHub (откроется браузер)..." -ForegroundColor Cyan
    & $gh auth login -h github.com -p https -w
}

if (git remote get-url origin 2>$null) {
    git remote set-url origin "https://github.com/kvant04/$repo.git"
} else {
    git remote add origin "https://github.com/kvant04/$repo.git"
}

Write-Host "Создаю репозиторий kvant04/$repo и отправляю код..." -ForegroundColor Cyan
& $gh repo create $repo --public --source=. --remote=origin --push

Write-Host ""
Write-Host "Готово: https://github.com/kvant04/$repo" -ForegroundColor Green
Write-Host "Чтобы включить сайт в интернете: Settings -> Pages -> Source: Deploy from branch, branch main, folder / (root)"
