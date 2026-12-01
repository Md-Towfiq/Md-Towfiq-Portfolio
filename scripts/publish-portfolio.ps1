<#
.SYNOPSIS
  Zero-Install GitHub Pages Deployer for Md Towfiq's Geospatial Portfolio.
  Uses GitHub's official REST & Git Data API in built-in Windows PowerShell.
  No Git or GitHub CLI installation required.
  Default target repo: "Md-Towfiq-Portfolio" -> https://<username>.github.io/Md-Towfiq-Portfolio/
#>
param(
    [string]$RepoName = "Md-Towfiq-Portfolio",
    [switch]$DryRun,
    [string]$Token = ""
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}

$RootDir = Split-Path -Parent $PSScriptRoot
$ExcludeNames = @(".DS_Store", "Thumbs.db")
$ExcludeDirs  = @(".git", "node_modules")

function Get-PublishFiles {
    param([string]$BaseDir)
    $list = New-Object System.Collections.Generic.List[object]
    $all = Get-ChildItem -Path $BaseDir -Recurse -File -Force
    foreach ($f in $all) {
        $rel = $f.FullName.Substring($BaseDir.Length).TrimStart('\', '/') -replace '\\', '/'
        if (-not $rel) { continue }
        $segments = $rel -split '/'
        $skip = $false
        foreach ($seg in $segments) {
            if ($ExcludeDirs -contains $seg) { $skip = $true; break }
        }
        if ($skip) { continue }
        if ($ExcludeNames -contains $f.Name) { continue }
        if ($f.Extension -eq ".log") { continue }
        $mode = if ($rel -match "^scripts/.*\.ps1$") { "100755" } else { "100644" }
        $list.Add([PSCustomObject]@{
            RelativePath = $rel
            FullPath     = $f.FullName
            Size         = $f.Length
            Mode         = $mode
        })
    }
    return @($list.ToArray() | Sort-Object RelativePath)
}

$Files = Get-PublishFiles -BaseDir $RootDir

if ($DryRun) {
    Write-Host "=== DRY RUN: Portfolio files staged for GitHub ($($Files.Count) files) ===" -ForegroundColor Cyan
    $total = 0
    foreach ($f in $Files) {
        $total += $f.Size
        Write-Host ("  [{0}] {1} ({2:N1} KB)" -f $f.Mode, $f.RelativePath, ($f.Size / 1KB))
    }
    Write-Host ("Total payload: {0:N1} KB" -f ($total / 1KB)) -ForegroundColor Green
    exit 0
}

Write-Host ""
Write-Host "=======================================================================" -ForegroundColor DarkCyan
Write-Host "  Md Towfiq Portfolio -> Zero-Install GitHub Pages Deployer" -ForegroundColor Cyan
Write-Host "=======================================================================" -ForegroundColor DarkCyan
Write-Host ""
Write-Host "Files staged for upload: $($Files.Count)" -ForegroundColor Gray
Write-Host "Tip: Press Enter for 'Md-Towfiq-Portfolio' -> https://md-towfiq.github.io/Md-Towfiq-Portfolio/" -ForegroundColor Yellow
Write-Host "     (GitHub converts spaces to hyphens automatically.)" -ForegroundColor DarkGray
Write-Host ""

$inputRepo = Read-Host "GitHub repository name [Press Enter for '$RepoName']"
if ($inputRepo -and $inputRepo.Trim()) {
    $RepoName = $inputRepo.Trim()
}
$RepoName = ($RepoName -replace '\s+', '-')

if (-not $Token) {
    $Token = [Environment]::GetEnvironmentVariable("GITHUB_TOKEN")
}
if (-not $Token) {
    $TokenUrl = "https://github.com/settings/tokens/new?scopes=repo,workflow&description=MdTowfiq-Portfolio-Deploy"
    Write-Host ""
    Write-Host "Need a GitHub Personal Access Token (scopes: repo + workflow)." -ForegroundColor Cyan
    Write-Host "Direct link: $TokenUrl" -ForegroundColor White
    $openAns = Read-Host "Open that GitHub token page in your browser now? [Y/n]"
    if ($openAns -notmatch "^(?i)n") {
        Start-Process $TokenUrl
    }
    Write-Host ""
    Write-Host "Click 'Generate token' on GitHub, copy it (ghp_...), then paste below:" -ForegroundColor Yellow
    $sec = Read-Host "Paste GitHub Token (hidden while typing)" -AsSecureString
    $bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
    try {
        $Token = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr).Trim()
    } finally {
        [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    }
}

if (-not $Token) {
    Write-Host "No token provided. Cancelled." -ForegroundColor Red
    exit 1
}

function Invoke-GitHubApi {
    param(
        [string]$Method,
        [string]$Endpoint,
        $Body = $null,
        [switch]$AllowNotFound
    )
    $url = if ($Endpoint -match "^https?://") { $Endpoint } else { "https://api.github.com$Endpoint" }
    $req = [System.Net.HttpWebRequest]::Create($url)
    $req.Method = $Method
    $req.Timeout = 45000
    $req.UserAgent = "MdTowfiq-Portfolio-Deployer/2.0"
    $req.Accept = "application/vnd.github+json"
    $req.Headers.Add("Authorization", "Bearer $Token")
    $req.Headers.Add("X-GitHub-Api-Version", "2022-11-28")

    if ($null -ne $Body) {
        $json = if ($Body -is [string]) { $Body } else { $Body | ConvertTo-Json -Depth 10 -Compress }
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $req.ContentType = "application/json; charset=utf-8"
        $req.ContentLength = $bytes.Length
        $s = $req.GetRequestStream()
        $s.Write($bytes, 0, $bytes.Length)
        $s.Close()
    }

    try {
        $resp = $req.GetResponse()
        try {
            $reader = New-Object System.IO.StreamReader($resp.GetResponseStream(), [System.Text.Encoding]::UTF8)
            $text = $reader.ReadToEnd()
            $reader.Close()
            if ($text) { return ($text | ConvertFrom-Json) }
            return $null
        } finally {
            $resp.Close()
        }
    } catch [System.Net.WebException] {
        $webResp = $_.Exception.Response
        if ($webResp) {
            $code = [int]$webResp.StatusCode
            $errReader = New-Object System.IO.StreamReader($webResp.GetResponseStream(), [System.Text.Encoding]::UTF8)
            $errBody = $errReader.ReadToEnd()
            $errReader.Close()
            if ($AllowNotFound -and $code -eq 404) { return $null }
            throw "GitHub API $Method $Endpoint failed (HTTP $code): $errBody"
        }
        throw
    }
}

Write-Host ""
Write-Host "[1/4] Verifying GitHub identity..." -ForegroundColor Cyan
$user = Invoke-GitHubApi -Method "GET" -Endpoint "/user"
$Owner = $user.login
$IsUserSite = ($RepoName.ToLower() -eq "$($Owner.ToLower()).github.io")
$PagesUrl = if ($IsUserSite) { "https://$($Owner.ToLower()).github.io/" } else { "https://$($Owner.ToLower()).github.io/$RepoName/" }
$RepoUrl = "https://github.com/$Owner/$RepoName"
Write-Host "      Authenticated as: $Owner" -ForegroundColor Green

Write-Host "[2/4] Checking repository $Owner/$RepoName..." -ForegroundColor Cyan
$repo = Invoke-GitHubApi -Method "GET" -Endpoint "/repos/$Owner/$RepoName" -AllowNotFound
$DefaultBranch = "main"
if (-not $repo) {
    Write-Host "      Creating public repository '$RepoName'..." -ForegroundColor Yellow
    $repo = Invoke-GitHubApi -Method "POST" -Endpoint "/user/repos" -Body @{
        name        = $RepoName
        description = "Md Towfiq — Geospatial Engineer & Enterprise Cloud GIS Portfolio (ArcGIS Enterprise, GeoAI, Remote Sensing, Azure)"
        homepage    = $PagesUrl
        private     = $false
        auto_init   = $true
    }
    $DefaultBranch = if ($repo.default_branch) { $repo.default_branch } else { "main" }
    Start-Sleep -Seconds 2
    Write-Host "      Created: $RepoUrl" -ForegroundColor Green
} else {
    $DefaultBranch = if ($repo.default_branch) { $repo.default_branch } else { "main" }
    Write-Host "      Found existing repository ($RepoUrl, branch: $DefaultBranch)" -ForegroundColor Green
}

Write-Host "[3/4] Uploading $($Files.Count) portfolio files in one atomic commit..." -ForegroundColor Cyan
$ref = Invoke-GitHubApi -Method "GET" -Endpoint "/repos/$Owner/$RepoName/git/ref/heads/$DefaultBranch" -AllowNotFound
if (-not $ref) {
    $initBytes = [System.Text.Encoding]::UTF8.GetBytes("# $RepoName`n")
    $null = Invoke-GitHubApi -Method "PUT" -Endpoint "/repos/$Owner/$RepoName/contents/README.md" -Body @{
        message = "chore: initialize portfolio repository"
        content = [Convert]::ToBase64String($initBytes)
        branch  = $DefaultBranch
    }
    Start-Sleep -Seconds 1
    $ref = Invoke-GitHubApi -Method "GET" -Endpoint "/repos/$Owner/$RepoName/git/ref/heads/$DefaultBranch"
}

$parentCommitSha = $ref.object.sha
$parentCommit = Invoke-GitHubApi -Method "GET" -Endpoint "/repos/$Owner/$RepoName/git/commits/$parentCommitSha"
$baseTreeSha = $parentCommit.tree.sha

$treeItems = New-Object System.Collections.Generic.List[object]
$idx = 0
foreach ($f in $Files) {
    $idx++
    Write-Host ("      ({0}/{1}) Uploading {2}..." -f $idx, $Files.Count, $f.RelativePath) -ForegroundColor DarkGray
    $rawBytes = [System.IO.File]::ReadAllBytes($f.FullPath)
    $b64 = [Convert]::ToBase64String($rawBytes)
    $blobJson = '{"content":"' + $b64 + '","encoding":"base64"}'
    $blob = Invoke-GitHubApi -Method "POST" -Endpoint "/repos/$Owner/$RepoName/git/blobs" -Body $blobJson
    $treeItems.Add(@{
        path = $f.RelativePath
        mode = $f.Mode
        type = "blob"
        sha  = $blob.sha
    })
}

$newTree = Invoke-GitHubApi -Method "POST" -Endpoint "/repos/$Owner/$RepoName/git/trees" -Body @{
    tree = @($treeItems.ToArray())
}

$commitMsg = "feat: deploy Md Towfiq Geospatial Portfolio ($(Get-Date -Format 'yyyy-MM-dd HH:mm'))"
$newCommit = Invoke-GitHubApi -Method "POST" -Endpoint "/repos/$Owner/$RepoName/git/commits" -Body @{
    message = $commitMsg
    tree    = $newTree.sha
    parents = @($parentCommitSha)
}

$null = Invoke-GitHubApi -Method "PATCH" -Endpoint "/repos/$Owner/$RepoName/git/refs/heads/$DefaultBranch" -Body @{
    sha   = $newCommit.sha
    force = $false
}
Write-Host "      Pushed cleanly! Commit SHA: $($newCommit.sha.Substring(0, 8))" -ForegroundColor Green

Write-Host "[4/4] Enabling GitHub Pages..." -ForegroundColor Cyan
try {
    $null = Invoke-GitHubApi -Method "POST" -Endpoint "/repos/$Owner/$RepoName/pages" -Body @{
        build_type = "workflow"
    }
    Write-Host "      GitHub Pages enabled (GitHub Actions workflow)!" -ForegroundColor Green
} catch {
    try {
        $null = Invoke-GitHubApi -Method "PUT" -Endpoint "/repos/$Owner/$RepoName/pages" -Body @{
            build_type = "workflow"
        }
        Write-Host "      GitHub Pages configured (GitHub Actions workflow)!" -ForegroundColor Green
    } catch {
        Write-Host "      Note: Auto-enable returned: $($_.Exception.Message)" -ForegroundColor Yellow
        Write-Host "      Enable in 1 click at: $RepoUrl/settings/pages -> Source: GitHub Actions" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "=======================================================================" -ForegroundColor Green
Write-Host "  DEPLOYED SUCCESSFULLY!" -ForegroundColor Green
Write-Host "  Repository     : $RepoUrl" -ForegroundColor White
Write-Host "  Deploy Status  : $RepoUrl/actions" -ForegroundColor White
Write-Host "  Live Portfolio : $PagesUrl  (live in ~45-60 seconds)" -ForegroundColor Cyan
Write-Host "=======================================================================" -ForegroundColor Green
Write-Host ""

Start-Process "$RepoUrl/actions"
