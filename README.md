# TaskFlow — Task Manager CI/CD Demo

A responsive task manager website built to demonstrate a complete CI/CD pipeline with **GitHub Actions** and **GitHub Pages**.

## Features

- Add tasks, mark them complete, and delete them.
- Filter tasks by All, Active, and Completed.
- Clear all completed tasks.
- Save tasks in the browser with `localStorage`.
- Responsive layout for desktop and mobile.

## Tech stack

- HTML, CSS, JavaScript (ES modules)
- Node.js built-in test runner (`node:test`)
- GitHub Actions
- GitHub Pages

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm test
npm run build
```

The production website is generated in the `dist/` folder. To preview it locally, use any static file server, for example:

```bash
npx serve dist
```

## CI/CD pipeline

The workflow is `.github/workflows/ci-cd.yml` and runs on every push to `main`, on pull requests targeting `main`, and when manually started from the Actions tab.

1. **Test** — checks out the code and runs the automated test suite.
2. **Build** — runs only after Test succeeds, creates `dist/`, then uploads it as the `website-build` artifact using `actions/upload-artifact`.
3. **Deploy** — runs only after Build succeeds. It downloads `website-build` using `actions/download-artifact`, packages the downloaded files for Pages using `actions/upload-pages-artifact`, and deploys them using `actions/deploy-pages`. It is skipped for pull requests.

The artifact is the hand-off between jobs: jobs run on separate hosted runners, so the Deploy job explicitly downloads the files produced by Build instead of relying on files left behind by the Build runner.

## Publish it on GitHub Pages

1. Create a new GitHub repository named `task-manager-ci-cd` (or another name).
2. Upload/push all files from this project to the repository's `main` branch. Keep the `.github/workflows/ci-cd.yml` path unchanged.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab. The workflow should start automatically after the push. You can also run it using **Run workflow**.
6. Wait until Test, Build, and Deploy are green. The deployed site URL appears in the Deploy job and under **Settings → Pages**.

After that, every successful push to `main` will run the pipeline and publish the new version automatically. Pull requests run Test and Build but do not deploy.

## Suggested demo for the presentation

1. Open the live website and add a task.
2. Change the heading in `src/index.html` (for example, change `Make today` to `Make every day`).
3. Commit and push the change to `main`.
4. Open **Actions** and show the three jobs running in order.
5. Open the deployed website and show the updated heading.

## Test coverage

The tests cover task creation and title validation, toggling completion, deleting tasks, and calculating task statistics including the empty-list case.
