const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const resultFile = path.join(__dirname, 'git-result.json');
const TARGET_REPO = 'https://github.com/itxunknown39-web/mkamranirshad.git';

function run(cmd) {
  try {
    console.log(`Running: ${cmd}`);
    return execSync(cmd, { encoding: 'utf8', stdio: 'pipe' }).trim();
  } catch (error) {
    return {
      error: true,
      message: error.message,
      stderr: error.stderr ? error.stderr.toString() : ''
    };
  }
}

function setup() {
  console.log("--- STARTING GITHUB PUSH ACTIONS ---");
  const report = {
    gitInstalled: false,
    gitInitialized: false,
    commitCreated: false,
    branchRenamed: false,
    remoteConfigured: false,
    pushed: false,
    error: null,
    repoUrl: TARGET_REPO,
    branch: "main",
    commitHash: ""
  };

  // 1. Verify Git
  const gitVer = run("git --version");
  if (typeof gitVer === 'object' && gitVer.error) {
    report.error = "Git is not installed or not in PATH.";
    fs.writeFileSync(resultFile, JSON.stringify(report, null, 2));
    console.error(report.error);
    return;
  }
  report.gitInstalled = true;

  // 2. Git Init if needed
  if (!fs.existsSync(path.join(__dirname, '.git'))) {
    run("git init");
    console.log("Initialized empty Git repository");
  }
  report.gitInitialized = true;

  // Configure user info if none exists to prevent commit failures
  const username = run("git config user.name");
  if (!username || (typeof username === 'object' && username.error)) {
    run('git config user.name "itxunknown39-web"');
  }
  const useremail = run("git config user.email");
  if (!useremail || (typeof useremail === 'object' && useremail.error)) {
    run('git config user.email "kamran@example.com"');
  }

  // 3. Stage all files
  run("git add .");

  // 4. Create commit if needed
  const logCheck = run("git log -1");
  if (typeof logCheck === 'object' && logCheck.error) {
    // No commits exist yet, create initial commit
    const commitRes = run('git commit -m "initial commit"');
    console.log("Created initial commit:", commitRes);
  } else {
    // Check for changes to commit
    const diffCheck = run("git status --porcelain");
    if (diffCheck && diffCheck.length > 0) {
      const commitRes = run('git commit -m "update project files"');
      console.log("Committed new changes:", commitRes);
    } else {
      console.log("Nothing to commit, working tree clean");
    }
  }
  report.commitCreated = true;

  // 5. Rename default branch to main
  run("git branch -M main");
  report.branchRenamed = true;

  // 6. Configure remote origin
  let remoteCheck = run("git remote get-url origin");
  if (typeof remoteCheck === 'object' && remoteCheck.error) {
    console.log("Adding remote origin...");
    run(`git remote add origin ${TARGET_REPO}`);
  } else {
    console.log("Updating remote origin...");
    run(`git remote set-url origin ${TARGET_REPO}`);
  }
  report.remoteConfigured = true;

  // 7. Push to remote origin/main
  console.log("Pushing to remote origin/main...");
  const pushRes = run("git push -u origin main");
  console.log("Push result:", pushRes);

  if (typeof pushRes === 'object' && pushRes.error) {
    if (
      pushRes.stderr.includes("authentication") ||
      pushRes.stderr.includes("Permission denied") ||
      pushRes.stderr.includes("Could not read from remote repository") ||
      pushRes.message.includes("authentication")
    ) {
      report.error = "AUTHENTICATION_REQUIRED: GitHub Push failed due to authentication. Please log in or authenticate.";
    } else {
      report.error = "Push error: " + (pushRes.stderr || pushRes.message);
    }
    fs.writeFileSync(resultFile, JSON.stringify(report, null, 2));
    console.error(report.error);
    return;
  }

  report.pushed = true;
  report.branch = run("git branch --show-current") || "main";
  report.commitHash = run("git rev-parse HEAD");

  console.log("--- GITHUB PUSH COMPLETED SUCCESSFULLY ---");
  fs.writeFileSync(resultFile, JSON.stringify(report, null, 2));
}

setup();
