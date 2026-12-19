$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
function Invoke-CodyarGit {
  $ErrorActionPreference = 'Continue'
  & git -c 'http.version=HTTP/1.1' -c 'http.postBuffer=33554432' -c 'credential.helper=' -c 'credential.https://github.com.helper=' -c 'credential.https://github.com.helper=!gh auth git-credential' -c core.autocrlf=false -c core.safecrlf=false -c user.name=pazhoohesh-khamir -c user.email=pazhoohesh-khamir@users.noreply.github.com @args
  if ($LASTEXITCODE -ne 0) {throw 'Git failed. No force push was used.'}
}
$remote='https://github.com/pazhoohesh-khamir/codyar.git'
$target=Join-Path ([IO.Path]::GetTempPath()) ("codyar-update-"+[guid]::NewGuid().ToString())
$files=@('app.tsx','style.css','pack.mjs','fest8.json','fest-test.py','dist/index.html','dist/sw.js','package.json','package-lock.json','README.md','Update-Codyar.ps1')
foreach ($f in $files) {
  if (!(Test-Path -LiteralPath (Join-Path $PSScriptRoot $f))) {throw "Missing $f. Extract the full ZIP first."}
}
$loginName = & gh api --hostname github.com user --jq .login
if ($LASTEXITCODE -ne 0 -or $loginName -ne 'pazhoohesh-khamir') {throw 'Check gh auth status and switch to pazhoohesh-khamir.'}
Invoke-CodyarGit clone --quiet --branch main $remote $target
Push-Location -LiteralPath $target
try {
  $main=Invoke-CodyarGit rev-parse HEAD
  $site=Invoke-CodyarGit rev-parse refs/remotes/origin/gh-pages
  $oldTree=Invoke-CodyarGit rev-parse 'refs/remotes/origin/gh-pages^{tree}'
  if ($main -ne '972205398e2a46874b4d7b91d4ca98db3816057a' -or $site -ne '4df21a0aaa48d4f825fd2b87a6ce8b663004f3fe') {
    $msg=Invoke-CodyarGit log '-1' '--format=%s'
    if ($msg -eq 'Codyar 1.1 - FEST8 integration' -and (Invoke-CodyarGit rev-parse HEAD:dist) -eq $oldTree) {Write-Host 'Already published to both branches.';return}
    throw 'Branches changed. Stopping to protect newer work.'
  }
  foreach ($f in $files) {
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $f) -Destination (Join-Path $target $f) -Force
  }
  Invoke-CodyarGit add --all
  Invoke-CodyarGit commit -q -m 'Codyar 1.1 - FEST8 integration'
  $newMain=Invoke-CodyarGit rev-parse HEAD
  $newSite=Invoke-CodyarGit commit-tree HEAD:dist -p $site -m 'Publish Codyar 1.1'
  Invoke-CodyarGit push --atomic origin HEAD:refs/heads/main "${newSite}:refs/heads/gh-pages"
  $heads=Invoke-CodyarGit ls-remote --heads origin main gh-pages
  if ($heads -notcontains "$newMain`trefs/heads/main" -or $heads -notcontains "$newSite`trefs/heads/gh-pages") {throw 'Check remote branches before retrying.'}
  Write-Host 'Verified main and gh-pages. GitHub Pages will rebuild.'
  Write-Host 'https://pazhoohesh-khamir.github.io/codyar/'
} finally {Pop-Location}
