---
title: "Computer Setup for Data Science Clinic"
tutorial_choices: true
---

# Computer setup for Data Science Clinic

Complete this checklist in **week one** and escalate anything that does not work to your TA. Do not let a broken setup carry into week two: each week that you fail to complete your tasks and push assigned coding tasks will give you a grade of 0. Clinic staff support the tools listed here.

Choose your **operating system** and **where you will work** to reveal your checklist. Ask your mentor if you are unsure whether your project uses the cluster. You can change either selection below.

{% include tutorial-choices.html %}

<div data-platform-guide hidden markdown="1">

<ol data-tutorial-contents aria-label="Tutorial steps"></ol>

<h2 id="1-install-local-tools">1. Set up your computer</h2>

Install [Visual Studio Code](https://code.visualstudio.com/download), then follow your platform's steps.

<div id="setup-tools-mac" data-platform="mac" hidden markdown="1">

Use your **Terminal** app for commands on your own computer.

On **Mac**, open VS Code's command palette and run **Shell Command: Install 'code' command in PATH**, then restart Terminal. On **Linux**, follow [VS Code's installation instructions](https://code.visualstudio.com/docs/setup/linux) for your distribution. Check that `code --version` works.

<div data-work-location="local" hidden markdown="1">

- **Mac:** Try `git --version` and `make --version`. If either is missing, run `xcode-select --install` to install Apple's command-line tools. Install [Docker Desktop for Mac](https://docs.docker.com/desktop/setup/install/mac-install/) and start it.
- **Linux:** Install [Git](https://git-scm.com/downloads/linux) and Make using your distribution's package manager. Follow [Docker's Linux installation guide](https://docs.docker.com/engine/install/) for your distribution, including its post-installation steps.

</div>

</div>

<div id="setup-tools-windows" data-platform="windows" hidden markdown="1">

<div data-work-location="cluster" hidden markdown="1">

Use **PowerShell** for commands on your own computer. We recommend opening it in **Windows Terminal**, which is installed by default on Windows 11 (on Windows 10, install it from the [Microsoft Store](https://aka.ms/terminal)). Check that `code --version` works. The SSH guide in step 2 covers installing SSH.

</div>

<div data-work-location="local" hidden markdown="1">

Use **PowerShell** to install Windows tools and **Ubuntu (WSL)** for project commands. These are different shells with separate files and settings, and most Windows setup problems come from mixing them up.

Use **Windows Terminal** for both. It is installed by default on Windows 11; on Windows 10, install it from the [Microsoft Store](https://aka.ms/terminal). Open PowerShell or Ubuntu as tabs from the dropdown arrow next to your tabs, rather than using the standalone Ubuntu app. A PowerShell prompt starts with `PS C:\`; an Ubuntu prompt looks like `YOUR_LINUX_USERNAME@...:~$`.

1. [Install WSL and Ubuntu](https://learn.microsoft.com/en-us/windows/wsl/install). In **PowerShell as administrator**, run:

       wsl --install

   Restart when prompted. Open **Ubuntu** and create a Linux username and password when asked. This is the only Linux user you need: do not create additional users later (for example with `adduser`), and do not work as `root`. If Ubuntu opens as `root`, follow [WSL troubleshooting](./troubleshooting.md#troubleshooting-wsl) rather than creating a new user.

2. In **PowerShell**, check:

       wsl --list --verbose

   Ubuntu should be listed with version `2`.

3. In **Ubuntu**, check:

       whoami
       pwd

   You should see your Linux username (not `root`) and a path such as `/home/YOUR_LINUX_USERNAME`. If this fails, see [WSL troubleshooting](./troubleshooting.md#troubleshooting-wsl).

4. Install Git and Make in **Ubuntu**:

       sudo apt-get update
       sudo apt-get install git build-essential

5. Install [Docker Desktop for Windows](https://docs.docker.com/desktop/setup/install/windows-install/) on Windows (not inside Ubuntu) and start it. In Docker Desktop, check **both** of these settings, then click **Apply & restart**. See [Docker's WSL guide](https://docs.docker.com/desktop/features/wsl/).
   - **Settings → General → Use the WSL 2 based engine** is checked.
   - **Settings → Resources → WSL Integration**: the toggle next to **Ubuntu** is on. This is a separate switch below the "Enable integration with my default WSL distro" checkbox, and it is easy to miss.

   Docker Desktop must be running whenever you use Docker. In **PowerShell**, `wsl --list --verbose` should now also list `docker-desktop` as `Running`.

6. In VS Code, install the **WSL** extension. Keep project repositories in Ubuntu's home directory (`/home/YOUR_LINUX_USERNAME`), not in Windows folders such as `C:\Users\...` (which Ubuntu sees as `/mnt/c/Users/...`). Code under `/mnt/c` is slow from Ubuntu and causes permission and line-ending problems.

7. Open projects from **Ubuntu** by running `code .` in the project folder. The bottom left corner of VS Code should say **WSL: Ubuntu**. Do not open an Ubuntu repository through a Windows path (`\\wsl$\...` or `\\wsl.localhost\...`) in a Windows VS Code window, and do not edit a repository stored under `/mnt/c` from Ubuntu.

</div>

</div>

<div data-work-location="local" hidden markdown="1">

**Check:** In Mac/Linux Terminal or Ubuntu, run:

    /bin/bash --version
    git --version
    make --version
    docker run --rm hello-world

The first three commands should print version information. Docker should print a message starting with `Hello from Docker!`. If it says it cannot connect to the Docker daemon, open Docker Desktop and wait until it reports that the engine is running; see [troubleshooting](./troubleshooting.md#error-cannot-connect-to-the-docker-daemon-or-docker-command-not-found-in-wsl) if that does not help.

</div>

In VS Code, confirm you can open, edit, and save a file.

<h2 id="2-set-up-github-and-ssh">2. Set up GitHub and SSH</h2>

Create a [GitHub account](https://github.com/signup) if you need one. Follow the [SSH setup guide](./ssh_github_cluster.md), choosing the same operating system and work location.

<div data-work-location="local" hidden markdown="1">

Create or reuse a key on your local computer and add its public key to GitHub.

**Check:** The GitHub check in your local terminal should greet you with your GitHub username.

</div>

<div data-work-location="cluster" hidden markdown="1">

You use **one key**, created on your own computer, for both GitHub and the cluster. Add its public key to GitHub and to your cluster account. When you connect, SSH agent forwarding lets Git on the cluster use the key loaded on your computer, so the private key never leaves your computer.

**Check:** Run the GitHub check on your computer, then log in to the cluster and run `ssh-add -l` and the GitHub check there too.

</div>

<h2 id="3-clone-your-project">3. Open your project</h2>

Ask your mentor or TA for the repository URL and access. Copy its **SSH** URL from GitHub's **Code** button.

<div data-work-location="cluster" hidden markdown="1">

<h3 id="6-connect-to-the-cluster-if-your-project-uses-it">Connect to the cluster</h3>

Your project needs a cluster account and permission to use compute nodes. Ask your TA if access has not been arranged. Complete the cluster steps in the [SSH guide](./ssh_github_cluster.md), including its authentication checks.

In **Mac/Linux Terminal** or **Windows PowerShell** on your own computer, connect using the alias from that guide:

    ssh fe.ds

The load balancer chooses a login node, so a prompt such as `CNET@fe01:~$` can change between connections. Your home directory is shared; `tmux` and `screen` sessions stay on the node where they started.

Use login nodes for light file editing, transfers, and submitting or monitoring jobs. Run computation, code agents, and remote IDE backends on compute nodes. Consult the [current login node policy](https://cluster-policy.ds.uchicago.edu/using-the-cluster/login-nodes/) for resource limits.

**Check compute access:** From the login node, request a short CPU-only session:

    srun --partition=general --qos=interactive --time=00:15:00 --cpus-per-task=1 --mem=2G --pty /bin/bash

Once resources are allocated, run `hostname` to confirm you are on a compute node, then check `git --version`. Keep this compute session open for the project setup below.

**Not added to a Slurm account yet?** If `srun` fails with `Invalid account or account/partition combination specified`, run `sinfo` on the login node. If `ssh fe.ds` worked and `sinfo` prints a table of partitions (such as `general`), your cluster account and SSH keys are set up correctly; you just have not been added to a Slurm account yet, so you cannot request resources. **This is okay and counts as completing this check.** Let your TA know, and clinic staff will add you to your project's Slurm account. Until then, clone your repository on the login node; run Claude Code and project code only once you can get a compute node. If `ssh fe.ds` or `sinfo` fails, see [cluster troubleshooting](./troubleshooting.md#troubleshooting-cluster).

</div>

<div data-work-location="local" hidden markdown="1">

Run these commands in **Mac/Linux Terminal** or **Ubuntu** on your own computer:

</div>

<div data-work-location="cluster" hidden markdown="1">

Run these commands **on your allocated compute node**:

</div>

    cd ~
    git clone YOUR_REPOSITORY_SSH_URL
    cd YOUR_REPOSITORY_NAME

Clone from your home directory (`cd ~`) or a folder inside it. Never clone into `~/.ssh`. Follow the repository's README to configure its environment.

<div data-work-location="local" hidden markdown="1">

Open the project in VS Code:

    code .

If it uses a devcontainer, install VS Code's **Dev Containers** extension and choose **Dev Containers: Reopen in Container**.

**Check:** Confirm the project's environment starts.

<h3 id="python-interpreter">Set up a Python interpreter</h3>

An interpreter is the program that runs Python code; an environment is an interpreter plus a set of installed packages. VS Code calls choosing an environment "selecting an interpreter." You need one for:
1. Running Python scripts.
2. Executing Jupyter notebooks.
3. Editor features in VS Code, such as autocomplete, go to definition, highlighting errors and linting issues, and using the Run And Debug VS Code feature. VS Code can only check your code against the packages in the environment you select.

#### How to run Python scripts
Python scripts should always be run inside of the Docker container, using a command like: `docker compose run --rm {project name} uv run my_python_script.py`, where `{project name}` is the service name in your `docker-compose.yaml`, or through a convenient `make` command to shorthand the longer command. 

You may also run from a terminal running inside the Docker container (started using `make run-interactive`), in which case `uv run my_python_script.py` is enough.

#### How to select an interpreter for Jupyter notebooks and editor features
There are two ways to select an appropriate interpreter for notebooks and editor features.

**First method: Virtual environment with uv, outside of Docker.** Follow these steps:
1. Install uv, following the instructions [here](https://docs.astral.sh/uv/getting-started/installation/). If you are using Windows, you should install uv in WSL.
2. In a terminal inside your project directory (not in the Docker container), run `uv sync --python 3.12`. This creates a virtual environment in `.venv`, downloading Python 3.12 if needed.
3. Select the interpreter for editor features: open the Command Palette (`Cmd+Shift+P` on Mac, `Ctrl+Shift+P` on Windows), select `Python: Select Interpreter`, and choose the interpreter with a name like `{project name} (3.12.*) ./.venv/bin/python`.
4. Select the interpreter for a Jupyter notebook in VS Code: If you do not have an interpreter selected, there will be a `Select Kernel` option in the top-right of your notebook. Click it, click `Python Environments...` and select the interpreter with a name like `{project name} (3.12.*) ./.venv/bin/python`.

**Second method: Attach VS Code to a running Docker container.** Follow these steps (requires the Dev Containers extension):
1. In a terminal inside your project directory, run `make run-interactive`. This will start an interactive session inside the Docker container. Leave this terminal open: when you exit it, the container is deleted and VS Code disconnects.
2. Click the `><` symbol in the bottom-left of your VS Code window and select `Attach to Running Container`. If a warning message appears, select `Got it`.
3. Select the container: There should be only one container to select in the dropdown. If there are multiple, select the one that contains the name of your project. This will open a new VS Code window with `>< Container {project name}` in the bottom left corner.
4. The first time you do this for this project, a project folder will not be selected. Click the file explorer icon in the top left, click **Open Folder**, delete the default (probably `/root/`) and type `/project/` and hit enter.
5. Also the first time, install the Python and Jupyter extensions in the container: open the Extensions view, find them under `Local - Installed` (they will show as disabled), and install each one in the container.
6. Select the interpreter for editor features: open the Command Palette (`Cmd+Shift+P` on Mac, `Ctrl+Shift+P` on Windows), select `Python: Select Interpreter`, and choose the interpreter with a name like `Python 3.12.* /opt/venv/bin/python` (not `./.venv/bin/python`).
7. Select the interpreter for a Jupyter notebook in VS Code: If you do not have an interpreter selected, there will be a `Select Kernel` option in the top-right of your notebook. Click it, click `Python Environments...` and select the interpreter with a name like `Python 3.12.* /opt/venv/bin/python` (not `./.venv/bin/python`).

</div>

<div data-work-location="cluster" hidden markdown="1">

For VS Code, use its **Remote - SSH** extension to connect to your allocated compute node, with the SSH configuration from the guide. Ask your TA for your team's connection workflow. Run `exit` to release this test session when finished.

For project work, request the resources and time your team needs using the [interactive session](https://cluster-policy.ds.uchicago.edu/using-the-cluster/interactive-sessions/) or [batch job](https://cluster-policy.ds.uchicago.edu/using-the-cluster/batch-jobs/) instructions. For account or partition errors, see [cluster troubleshooting](./troubleshooting.md#cluster) or ask your TA.

Use your team's documented data location on the cluster. If data must be transferred from Box, ask your mentor for the project's transfer procedure. Keep data out of Git.

</div>

<h3 id="practice-the-pull-request-workflow">Practice the pull request workflow</h3>

Clinic work is submitted as pull requests. Before week two, practice the loop by adding your name to your project's README:

1. Create a branch, for example `git checkout -b add-YOUR_NAME-contributor`.
2. Open `README.md` and add your name under a `## Contributors` heading. If the heading does not exist yet, add it at the bottom of the file.
3. Commit the change and push your branch to GitHub.
4. Open a pull request into the main branch and request a review from your TA.

**Check:** Your pull request is open on GitHub with your TA requested as a reviewer.

If a teammate's pull request is merged first, yours may show a merge conflict because you both edited the same list. That is good practice too: update your branch from `main`, keep both names, and push again. Ask your TA for help or use the [Git branching tutorial](https://learngitbranching.js.org/?locale=en_US).

<h2 id="4-set-up-claude-code">4. Set up Claude Code</h2>

[Activate your University Claude Enterprise account](https://intranet.uchicago.edu/tools-and-resources/tools-and-applications/claude/getting-started-with-claude).

<div data-work-location="local" hidden markdown="1">

[Install Claude Code](https://claude.com/product/claude-code) on your own computer.

**Check:** Start a session in the desktop app or local project terminal.

</div>

<div data-work-location="cluster" hidden markdown="1">

Use your team's cluster environment to [install Claude Code](https://claude.com/product/claude-code) and start a session in your project directory **on an allocated compute node**. Ask your TA if the repository does not document agent setup.

**Check:** Confirm with `hostname` that you are on a compute node before starting the agent.

</div>

<div data-work-location="local" hidden markdown="1">

<h2 id="5-connect-box-if-your-project-uses-it">5. Connect Box, if your project uses it</h2>

Your mentor or TA will tell you which folder to use.

<div id="setup-box-mac" data-platform="mac" hidden markdown="1">

**Mac:** Install [Box Drive](https://www.box.com/resources/downloads) and sign in with your CNetID. In **Terminal**, set the path for the checks below:

    BOX_DIR="$HOME/Library/CloudStorage/Box-Box"

**Linux:** Ask your mentor for your project's Box download or mount procedure. Set `BOX_DIR` to the resulting local data folder before running the checks below.

</div>

<div id="setup-box-windows" data-platform="windows" hidden markdown="1">

Install [Box Drive for Windows](https://www.box.com/resources/downloads) and sign in with your CNetID. Follow [Box on Windows (WSL)](./box-wsl.md) to mount it at `/mnt/Box`. In **Ubuntu**, set:

    BOX_DIR=/mnt/Box

</div>

**Check:** In the [Box web app](https://uchicago.account.box.com/login), create `clinic-test.txt` in your top-level folder containing `hello`. Make it available locally using your platform's procedure, then run in **Mac/Linux Terminal** or **Ubuntu**:

    ls "$BOX_DIR"
    cat "$BOX_DIR/clinic-test.txt"
    docker run --rm -v "$BOX_DIR:/data" alpine cat /data/clinic-test.txt
    echo "hello again" > "$BOX_DIR/clinic-test-2.txt"

Both `cat` commands should print `hello`. If your setup syncs files, confirm `clinic-test-2.txt` appears in the Box web app. Delete both test files afterward. Checking a real file matters because Box Drive downloads contents on demand.

Set your project's `DATA_DIR` in its local `.env` file to the folder your mentor specifies. Keep data out of Git; see [large file storage](./large_file_storage.md).

</div>

</div>
