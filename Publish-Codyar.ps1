param([string]$Repository = 'pazhoohesh-khamir/codyar')
$ErrorActionPreference = 'Stop'
if ($Repository -notmatch '^[A-Za-z0-9-]+/codyar$') { throw 'Expected owner/codyar' }
foreach ($tool in @('git','gh')) {
  if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
    throw "Install Git for Windows and GitHub CLI, then reopen PowerShell. Missing $tool"
  }
}
function Invoke-CodyarGit {
  # Windows PowerShell may turn native stderr into a terminating error.
  $ErrorActionPreference = 'Continue'
  $PSNativeCommandUseErrorActionPreference = $false
  & git -c core.autocrlf=false -c core.safecrlf=false -c 'credential.https://github.com.helper=' -c 'credential.https://github.com.helper=!gh auth git-credential' @args
  if ($LASTEXITCODE -ne 0) { throw 'Git command failed. No force push was attempted.' }
}
$ErrorActionPreference = 'Continue'
$PSNativeCommandUseErrorActionPreference = $false
& gh auth status --hostname github.com
if ($LASTEXITCODE -ne 0) {
  & gh auth login --hostname github.com --web --git-protocol https
  if ($LASTEXITCODE -ne 0) {throw 'Sign in failed'}
}
$ErrorActionPreference = 'Stop'
$repoInfo = & gh api "repos/$Repository" | ConvertFrom-Json
if (-not $repoInfo.permissions.admin) {throw "Sign in with an administrator of $Repository using gh auth login or gh auth switch"}
if (-not (Test-Path "$PSScriptRoot/dist/index.html")) {throw 'Missing dist/index.html'}
$target = Join-Path ([IO.Path]::GetTempPath()) ("codyar-"+[guid]::NewGuid().ToString())
$remote = "https://github.com/$Repository.git"
$heads = Invoke-CodyarGit ls-remote --heads $remote
if ($heads) {throw 'This installer is for the initial publication only. The repository already has branches.'}
New-Item -ItemType Directory -Path $target | Out-Null
Push-Location $target
try {
  Invoke-CodyarGit init -b main
  Invoke-CodyarGit remote add origin $remote
  foreach ($item in @('app.tsx','bank.json','cases.txt','gen.py','index.html','pack.mjs','package.json','package-lock.json','style.css','test.mjs','tracks.json','tsconfig.json','vite.config.mjs','public','licenses','browser-test.py','README.md','.gitignore','Publish-Codyar.ps1','dist')) {
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $item) -Destination $target -Recurse -Force
  }
  Invoke-CodyarGit add --all
  $loginName = & gh api user --jq .login
  if ($LASTEXITCODE -ne 0 -or -not $loginName) {throw "Could not read the GitHub login."}
  Invoke-CodyarGit -c "user.name=$loginName" -c "user.email=$loginName@users.noreply.github.com" commit -m 'Release Codyar 1.0 with 1000 Persian defense prompts'
  $site = Invoke-CodyarGit -c "user.name=$loginName" -c "user.email=$loginName@users.noreply.github.com" commit-tree HEAD:dist -m "Publish static Codyar"
  Invoke-CodyarGit push --atomic origin main:refs/heads/main "${site}:refs/heads/gh-pages"
  $ErrorActionPreference = 'Continue'
  if (-not $repoInfo.has_pages) {
    '{"source":{"branch":"gh-pages","path":"/"}}' | & gh api -X POST "repos/$Repository/pages" --input -
    if ($LASTEXITCODE -ne 0) {throw 'Source uploaded. Select gh-pages / (root) under Settings > Pages.'}
  }
  & gh api "repos/$Repository/pages" --jq .html_url
  if ($LASTEXITCODE -ne 0) {throw 'Cannot verify Pages. Check Settings > Pages.'}
} finally {Pop-Location}
