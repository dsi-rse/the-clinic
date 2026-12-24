---
title: "Computer Setup for Data Science Clinic"
tutorial_choices: true
---

# Computer set up for Data Science Clinic

## Intro

This document contains information on how to prepare you computer for the data science clinic. Note that if you do not have these set up properly your grade may be penalized.

**This is the required technical onboarding for the first week of the quarter.** Work through it during week one and escalate anything that does not work to your TA — do not let a broken setup carry into week two. Each week that you fail to complete your tasks and push assigned coding tasks will give you a grade of 0. Solve your setup issues now and escalate issues to clinic staff as soon as possible.

Importantly there may be alternatives to the software listed below that has similar functionality. In the case of you using an alternative you will not receive support from the clinic staff/TAs/etc. We _strongly_ recommend you use the options below.

Choose your **operating system** and **where you will work on your project** to see the steps for your setup. Ask your mentor if you are unsure whether your project uses the cluster. You can change either choice at any time.

{% include tutorial-choices.html %}

<div data-platform-guide hidden markdown="1">

<ol data-tutorial-contents aria-label="Setup steps"></ol>

## Unix Command Line Terminal

You need to have access to a command line terminal for many of the tools that are used.

<div data-setup="mac-local mac-cluster" hidden markdown="1">

On a Mac you can find the command line / terminal using the `Terminal` application. On Linux, use your distribution's terminal application.

**Verification:** Make sure that you can open your terminal app and type in the following without getting an error:

    /bin/bash --version

</div>

<div data-setup="windows-local" hidden markdown="1">

You will need to install _Windows Subsystem for Linux_ ("WSL") and Ubuntu. To do this, follow the instructions [here](https://learn.microsoft.com/en-us/windows/wsl/install). **Importantly** Windows has a terminal called PowerShell which _is not_ the same as a unix terminal. If you aren't sure which one you are running, the PowerShell prompt starts with `PS C:\`.

Most Windows setup problems we see come from mixing up the Windows side and the Linux (WSL) side of your computer. Follow these rules:

- **Use Windows Terminal.** It is installed by default on Windows 11; on Windows 10, install it from the [Microsoft Store](https://aka.ms/terminal). Open Ubuntu as a tab from the dropdown arrow next to your tabs. Use this instead of the standalone "Ubuntu" app or a plain PowerShell window, so you can easily tell (and switch between) PowerShell and Ubuntu.
- **Create exactly one Linux user.** The first time Ubuntu starts it asks you for a username and password. That user is the one you use for everything. Do not create additional users afterwards (for example with `adduser`) and do not work as `root`. If your prompt starts with `root@`, follow the [troubleshooting instructions](./troubleshooting.md#troubleshooting-wsl) rather than making a new user.
- **Keep your repositories in Linux.** Clone project repositories into your Linux home directory (`/home/YOUR_WSL_USERNAME`), not into your Windows folders (`C:\Users\...`, which shows up in WSL as `/mnt/c/Users/...`). Code under `/mnt/c` is very slow from WSL and causes permission and line-ending problems. (Box data is the one exception; see the [Box](#box) step.)
- **Open Linux files with Linux tools.** Open projects in VS Code from an Ubuntu terminal by running `code .` inside the project folder. The bottom left corner of VS Code should then say **WSL: Ubuntu**. Do not open your WSL repository through a Windows path (such as `\\wsl$\...` or `\\wsl.localhost\...`) in a Windows VS Code window, and do not edit a repository that lives on the Windows side from an Ubuntu terminal or a WSL VS Code window.
- **Check where you are.** In an Ubuntu terminal, `pwd` should print a path starting with `/home/`, not `/mnt/c/`.

**Verification:** Make sure that you can open Ubuntu in Windows Terminal and type in the following without getting an error:

    /bin/bash --version

Then open a PowerShell tab and run:

    wsl printf 'Default shell: $0\nUsername: $USER\nHome Directory: $(cd ~ && pwd)'

This should generate a return of:

    Default shell: /bin/bash
    Username: YOUR_WSL_USERNAME
    Home Directory: /home/YOUR_WSL_USERNAME

Where `YOUR_WSL_USERNAME` is the username you picked when setting up WSL. It <b>should not be `root`</b>. If one of these is incorrect, please go to [troubleshooting instructions](./troubleshooting.md#troubleshooting-wsl).

Additionally, open File Explorer, scroll to the bottom left, select 'Linux', 'Ubuntu', 'home', then right click on your username and select 'Pin to Quick Access'. Now your ubuntu home directory should appear in the top/middle left of file explorer.

</div>

<div data-setup="windows-cluster" hidden markdown="1">

You will use **PowerShell** for the commands in these instructions; you do not need WSL to work on the cluster. We recommend opening PowerShell in **Windows Terminal**, which is installed by default on Windows 11 (on Windows 10, install it from the [Microsoft Store](https://aka.ms/terminal)).

**Verification:** Open Windows Terminal and check that the prompt in the PowerShell tab starts with `PS C:\`. Then type in the following:

    ssh -V

If it prints an `OpenSSH` version, ssh is installed. If not, the [SSH instructions](./ssh_github_cluster.md) cover installing it.

</div>

## Visual Studio Code

Our default IDE is Visual Studio Code. Download it [here](https://code.visualstudio.com/download).

<div data-setup="mac-local" hidden markdown="1">

**Verification:** Make sure that you can open Visual Studio Code and can open and save a file.

</div>

<div data-setup="windows-local" hidden markdown="1">

Install VS Code on Windows (not inside Ubuntu), then install the **WSL** extension from the Extensions panel. This is what lets VS Code open projects that live in WSL.

**Verification:** Make sure that you can open Visual Studio Code and can open and save a file. Then run `code .` from an Ubuntu terminal and confirm the bottom left corner of the new VS Code window says **WSL: Ubuntu**.

</div>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

Also install the **Remote - SSH** extension from the Extensions panel. You will use it to connect VS Code to the cluster.

**Verification:** Make sure that you can open Visual Studio Code and can open and save a file, and that **Remote - SSH** appears under your installed extensions.

</div>

<div data-setup="mac-local windows-local" hidden markdown="1">

## Terminal based git

We expect students to have access to command line / terminal versions of git. While there are visual ways to access git (such as TortoiseGit, etc.) we expect git to be available on the command line when debugging issues.

More information on git can be found [here](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git).

<div data-setup="mac-local" hidden markdown="1">

Note that git (probably) will not need to be installed as it is frequently installed as part of another package. On Mac, if it is missing, running `git` offers to install Apple's command line tools. On Linux, install it with your distribution's package manager.

**Verification:** Make sure that you can open your terminal app and type in the following without getting an error:

    git --version

</div>

<div data-setup="windows-local" hidden markdown="1">

Git is usually already installed in Ubuntu. If it is not, install it in Ubuntu:

    sudo apt-get update
    sudo apt-get install git

**Verification:** Make sure that you can open Ubuntu and type in the following without getting an error:

    git --version

</div>

</div>

<div data-setup="mac-local windows-local" hidden markdown="1">

## Docker

<div data-setup="mac-local" hidden markdown="1">

On Mac you should install [Docker Desktop](https://docs.docker.com/desktop/setup/install/mac-install/) which is relatively straightforward to install. **Docker Desktop must be running** whenever you use Docker: open the app and check that it says the engine is running.

On Linux, follow [Docker's installation guide](https://docs.docker.com/engine/install/) for your distribution, including its post-installation steps.

**Verification:** Open up your terminal and type in the following commands:

    docker --version
    docker run --rm hello-world

</div>

<div data-setup="windows-local" hidden markdown="1">

Follow the instructions [here](https://docs.docker.com/desktop/windows/wsl/) for how to install Docker on WSL. Install Docker Desktop on Windows (not inside Ubuntu). Then, in Docker Desktop, check **both** of these settings and click **Apply & restart**:

1. **Settings → General → Use the WSL 2 based engine** is checked.
2. **Settings → Resources → WSL Integration**: the toggle next to **Ubuntu** is turned on. This is a separate switch below the "Enable integration with my default WSL distro" checkbox, and it is easy to miss.

**Docker Desktop must be running** whenever you use Docker. Open the Docker Desktop app and check that the bottom left corner says the engine is running. You can also run `wsl -l -v` in PowerShell; you should see `docker-desktop` listed as `Running`.

**Verification:** Open Ubuntu and type in the following commands:

    docker --version
    docker run --rm hello-world

</div>

The first prints the installed version. The second should print a message starting with `Hello from Docker!`. `docker --version` alone is not enough: it works even when the Docker engine is not running.

<div data-setup="windows-local" hidden markdown="1">

If the second command says it cannot connect to the Docker daemon, see [troubleshooting](./troubleshooting.md#error-cannot-connect-to-the-docker-daemon-or-docker-command-not-found-in-wsl).

</div>

</div>

<div data-setup="mac-local windows-local" hidden markdown="1">

## Make

Many projects use [make](https://www.gnu.org/software/make/manual/make.html) as a way to simplify project development.

<div data-setup="mac-local" hidden markdown="1">

On Mac, make will generally be installed, but if it is not then type

    xcode-select --install

to start an installation of XCode Command Line Tools.

On Linux, install make with your distribution's package manager (for example, `sudo apt-get install build-essential` on Ubuntu).

**Verification:** Open your terminal and type in the following command. If it returns without an error then make is installed:

    make --version

</div>

<div data-setup="windows-local" hidden markdown="1">

On Ubuntu make (should) be installed by default. If it is not present you will need to install the `build-essential` package, which can be done by typing the following in Ubuntu:

    sudo apt-get install build-essential

**Verification:** Open Ubuntu and type in the following command. If it returns without an error then make is installed:

    make --version

</div>

</div>

## SSH Keys

<div data-setup="mac-local windows-local" hidden markdown="1">

We will use SSH keys to authenticate to GitHub. Please see [these instructions](./ssh_github_cluster.md), choosing the same operating system and work location as here.

</div>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

We will use SSH keys to authenticate to GitHub and the DSI Cluster. Please see [these instructions](./ssh_github_cluster.md), choosing the same operating system and work location as here. You use one key, created on your own computer, for both: the cluster uses it through SSH agent forwarding, so Git on the cluster can reach GitHub without a copy of your private key.

</div>

**Verification:** Open
<span data-setup="mac-local mac-cluster" hidden>your terminal</span><span data-setup="windows-local" hidden>Ubuntu</span><span data-setup="windows-cluster" hidden>PowerShell</span>
and type the following command:

    ssh -T git@github.com

If this returns your username and something to the effect of `You've successfully authenticated` then it has worked.

If you gave your key a custom name (anything other than the defaults such as `id_ed25519`), `ssh -T git@github.com` will not find it on its own, even if `git` commands seem to work. Add a `Host github.com` entry for it, as described in [Add your key to GitHub](./ssh_github_cluster.md#add-your-key-to-github).

When you are done with SSH setup, run `cd ~` to leave the `.ssh` directory. Never clone repositories or create project files inside `.ssh`.

<div data-setup="mac-local windows-local" hidden markdown="1">

## Python Interpreter

An interpreter is the program that runs Python code; an environment is an interpreter plus a set of installed packages. VS Code calls choosing an environment "selecting an interpreter." You need one for:
1. Running Python scripts.
2. Executing Jupyter notebooks.
3. Editor features in VS Code, such as autocomplete, go to definition, highlighting errors and linting issues, and using the Run And Debug VS Code feature. VS Code can only check your code against the packages in the environment you select.

### How to run Python scripts
Python scripts should always be run inside of the Docker container, using a command like: `docker compose run --rm {project name} uv run my_python_script.py`, where `{project name}` is the service name in your `docker-compose.yaml`, or through a convenient `make` command to shorthand the longer command.

You may also run from a terminal running inside the Docker container (started using `make run-interactive`), in which case `uv run my_python_script.py` is enough.

### How to select an interpreter for Jupyter notebooks and editor features
There are two ways to select an appropriate interpreter for notebooks and editor features.

**First method: Virtual environment with uv, outside of Docker.** Follow these steps:
1. Install uv, following the instructions [here](https://docs.astral.sh/uv/getting-started/installation/).<span data-setup="windows-local" hidden> Install it inside Ubuntu, not on Windows.</span>
2. In a terminal inside your project directory (not in the Docker container), run `uv sync --python 3.12`. This creates a virtual environment in `.venv`, downloading Python 3.12 if needed.
3. Select the interpreter for editor features: open the Command Palette (<span data-setup="mac-local" hidden>`Cmd+Shift+P`, or `Ctrl+Shift+P` on Linux</span><span data-setup="windows-local" hidden>`Ctrl+Shift+P`</span>), select `Python: Select Interpreter`, and choose the interpreter with a name like `{project name} (3.12.*) ./.venv/bin/python`.
4. Select the interpreter for a Jupyter notebook in VS Code: If you do not have an interpreter selected, there will be a `Select Kernel` option in the top-right of your notebook. Click it, click `Python Environments...` and select the interpreter with a name like `{project name} (3.12.*) ./.venv/bin/python`.

**Second method: Attach VS Code to a running Docker container.** Follow these steps (requires the Dev Containers extension):
1. In a terminal inside your project directory, run `make run-interactive`. This will start an interactive session inside the Docker container. Leave this terminal open: when you exit it, the container is deleted and VS Code disconnects.
2. Click the `><` symbol in the bottom-left of your VS Code window and select `Attach to Running Container`. If a warning message appears, select `Got it`.
3. Select the container: There should be only one container to select in the dropdown. If there are multiple, select the one that contains the name of your project. This will open a new VS Code window with `>< Container {project name}` in the bottom left corner.
4. The first time you do this for this project, a project folder will not be selected. Click the file explorer icon in the top left, click **Open Folder**, delete the default (probably `/root/`) and type `/project/` and hit enter.
5. Also the first time, install the Python and Jupyter extensions in the container: open the Extensions view, find them under `Local - Installed` (they will show as disabled), and install each one in the container.
6. Select the interpreter for editor features: open the Command Palette (<span data-setup="mac-local" hidden>`Cmd+Shift+P`, or `Ctrl+Shift+P` on Linux</span><span data-setup="windows-local" hidden>`Ctrl+Shift+P`</span>), select `Python: Select Interpreter`, and choose the interpreter with a name like `Python 3.12.* /opt/venv/bin/python` (not `./.venv/bin/python`).
7. Select the interpreter for a Jupyter notebook in VS Code: If you do not have an interpreter selected, there will be a `Select Kernel` option in the top-right of your notebook. Click it, click `Python Environments...` and select the interpreter with a name like `Python 3.12.* /opt/venv/bin/python` (not `./.venv/bin/python`).

**Verification:** Open a `.py` file from your project in VS Code. The Python version in the bottom right corner of the window should belong to the interpreter you selected; hover over it to see the full path (`./.venv/bin/python` for the first method, `/opt/venv/bin/python` for the second). Then open a notebook and check that the kernel shown in its top right corner is the same interpreter.

</div>

<div data-setup="mac-local windows-local" hidden markdown="1">

## Claude Code

The University is providing access to Claude Enterprise accounts. Please [see these instructions for activating your account](https://intranet.uchicago.edu/tools-and-resources/tools-and-applications/claude/getting-started-with-claude) if you need. Then install Claude Code [using these instructions](https://claude.com/product/claude-code) either as a desktop application or as CLI.

**Verification:** Start a Claude Code session either in the desktop app or in a terminal.

</div>

<div data-setup="mac-local windows-local" hidden markdown="1">

## Box

We use Box for large file storage on many projects. Data that is too large to commit lives in a shared Box folder, and your project reads it through a `DATA_DIR` path set in the project's `.env` file rather than keeping the data in the repository (see [large file storage](./large_file_storage.md)). Your mentor or TA will tell you which Box folder your project uses. You can use your CNET to access your [university account here](https://uchicago.account.box.com/login).

You need **Box Drive**, not just the website, so that your code -- and the Docker container it runs in -- can open Box files like ordinary files. Download it [here](https://www.box.com/resources/downloads) and sign in with your CNET.

<div data-setup="mac-local" hidden markdown="1">

On Mac, Box Drive syncs to `~/Library/CloudStorage/Box-Box/` and requires no further setup. (Box Drive is not available for Linux; on Linux, ask your mentor for your project's procedure for getting Box data and use that folder in the commands below.)

**Verification:** First, in the [Box web app](https://uchicago.account.box.com), create a markdown file named `clinic-test.md` in your top-level folder containing the word `hello`. Then open your terminal and confirm you can list your Box folder, read that file, and read it from inside Docker:

    ls ~/Library/CloudStorage/Box-Box/
    cat ~/Library/CloudStorage/Box-Box/clinic-test.md
    docker run --rm -v ~/Library/CloudStorage/Box-Box:/data alpine cat /data/clinic-test.md

Each `cat` should print `hello`. Creating the file in the web app matters because Box only downloads files on demand, so a successful `ls` does not prove the file itself is available.

Finally, confirm that writes sync back up. Create a file from the terminal and check that it appears in the Box web app:

    echo "hello again" > ~/Library/CloudStorage/Box-Box/clinic-test-2.md

Once everything works, you can delete both test files.

</div>

<div data-setup="windows-local" hidden markdown="1">

Box Drive is a Windows application and the folder it creates cannot be read from WSL without additional configuration. Please follow [these instructions](./box-wsl.md) to make it available at `/mnt/Box`.

**Verification:** First, in the [Box web app](https://uchicago.account.box.com), create a markdown file named `clinic-test.md` in your top-level folder containing the word `hello`. Then open Ubuntu and confirm you can list your Box folder, read that file, and read it from inside Docker:

    ls /mnt/Box/
    cat /mnt/Box/clinic-test.md
    docker run --rm -v /mnt/Box:/data alpine cat /data/clinic-test.md

Each `cat` should print `hello`. Creating the file in the web app matters because Box only downloads files on demand, so a successful `ls` does not prove the file itself is available.

Finally, confirm that writes sync back up. Create a file from Ubuntu and check that it appears in the Box web app:

    echo "hello again" > /mnt/Box/clinic-test-2.md

Once everything works, you can delete both test files.

</div>

</div>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

## DSI Cluster

To access the cluster you need an account (which should have already been done for you). You will then need to set up SSH keys and verify that you can SSH into the machine. The step-by-step instructions for how to do this are in the [SSH Keys docs](./ssh_github_cluster.md).

Note that as part of these instructions you will add your SSH key to GitHub. This is a required part of this process.

The cluster now uses `login.ds.uchicago.edu` to route each connection to the least-loaded login node. Direct SSH to individual login nodes is retired. If you already have a `Host fe.ds` entry in your local SSH config, change its `HostName` to `login.ds.uchicago.edu`. You can keep the `fe.ds` nickname. See the [login node policy](https://cluster-policy.ds.uchicago.edu/using-the-cluster/login-nodes/).

**Verification:** Open
<span data-setup="mac-cluster" hidden>your terminal</span><span data-setup="windows-cluster" hidden>PowerShell</span>
and type in the following command:

    ssh fe.ds

If you have set this up correctly you should be connected to the AI cluster and see something like `CNET@fe01:~$`. The node name can change between connections; this is expected. After this, verify you set up ssh keys correctly:

    ssh-add -l
    ssh -T git@github.com

These commands should return something like `256 SHA256:sdlfjkwljflsdfkjs;flkjs;lfj user@host (ED25519)` and `Hi USERNAME! You've successfully authenticated ...`

Login nodes are limited to 1 CPU and 8 GB RAM per user, and 12 hours per process. Use compute nodes for computation, code agents, and remote IDE backends through [interactive sessions](https://cluster-policy.ds.uchicago.edu/using-the-cluster/interactive-sessions/) or [batch jobs](https://cluster-policy.ds.uchicago.edu/using-the-cluster/batch-jobs/).

After this, to verify that you have access to the cluster's compute nodes, type in the following at that prompt:

    srun -p general --pty /bin/bash

If the above command works then you should see something like `CNET@g007:~$` as the prompt. NOTE: you may get the error `srun: error: Lookup failed: Unknown host`, but you can ignore it.

_Make sure to type in `exit` when you are done!_

**Not added to a Slurm account yet?** If `srun` instead fails with `srun: error: Unable to allocate resources: Invalid account or account/partition combination specified`, check the following on the login node:

    sinfo

If `ssh fe.ds` worked and `sinfo` prints a table of partitions (such as `general`), your cluster account and SSH keys are set up correctly. You just have not been added to a Slurm account yet, so you cannot request resources. **This is okay and counts as completing this step.** Let your TA know, and clinic staff will add you to your project's Slurm account. If `ssh fe.ds` or `sinfo` fails, your setup is not complete; see [cluster troubleshooting](./troubleshooting.md#troubleshooting-cluster).

To use VS Code on the cluster, connect its **Remote - SSH** extension to a compute node you have been allocated, using the SSH configuration from the SSH instructions; ask your TA for your team's connection workflow. Use your team's documented data location on the cluster; if data must be transferred from Box, ask your mentor for the project's procedure. Keep data out of Git.

</div>

## GitHub Repository Cloned

<div data-setup="mac-local windows-local" hidden markdown="1">

You should have your GitHub repository cloned to the correct location. Copy the **SSH** URL from the green **Code** button on GitHub, then clone from your home directory (or a folder inside it)<span data-setup="windows-local" hidden> in Ubuntu</span>:

    cd ~
    git clone YOUR_REPOSITORY_SSH_URL

Do not clone inside `~/.ssh`<span data-setup="windows-local" hidden>, and do not clone into a Windows folder under `/mnt/c`</span>.

**Verification:** Open your GitHub repository in VS Code.
- If your project uses a devcontainer for Docker, it should be in the devcontainer extension.

<div data-setup="windows-local" hidden markdown="1">

- Your project should be located in the WSL filesystem (a path starting with `/home/`), and VS Code should say **WSL: Ubuntu** in the bottom left.

</div>

</div>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

Your repository should be cloned on the cluster. Copy the **SSH** URL from the green **Code** button on GitHub. Log in with `ssh fe.ds`, start a compute session with `srun` as in the [DSI Cluster](#dsi-cluster) step, and clone from your home directory:

    cd ~
    git clone YOUR_REPOSITORY_SSH_URL

If you have not been added to a Slurm account yet, you can clone from the login node instead. Do not clone inside `~/.ssh`.

**Verification:** On the cluster, type in the following, replacing `YOUR_REPOSITORY_NAME` with your repository's folder name:

    cd ~/YOUR_REPOSITORY_NAME
    git status

`git status` should report the branch you are on without an error.

</div>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

## Claude Code on the Cluster

The University is providing access to Claude Enterprise accounts. Please [see these instructions for activating your account](https://intranet.uchicago.edu/tools-and-resources/tools-and-applications/claude/getting-started-with-claude) if you need. Then [install Claude Code](https://claude.com/product/claude-code) as a CLI on the cluster, following your repository's instructions if it has any. Run it only on a compute node, never on a login node.

**Verification:** From a compute session (started with `srun`), run `hostname` to confirm you are on a compute node (for example `g007`), then start a Claude Code session in your repository folder. If you have not been added to a Slurm account yet, complete this check once you have been.

</div>

## Git and GitHub Workflow

Clinic work is submitted as pull requests, so you need to be comfortable with the basic branch-commit-push-PR loop before week two. You will practice it by adding your name to your project's README.

**Verification:** In your project repository:

1. Create a new branch, for example `git checkout -b add-YOUR_NAME-contributor`.
2. Open `README.md` and add your name under a `## Contributors` heading. If the heading does not exist yet, add it at the bottom of the file.
3. Commit the change and push your branch to GitHub.
4. Open a pull request into the main branch and request a review from your TA.

If a teammate's pull request is merged first, yours may show a merge conflict, because you both edited the same list. That is good practice too: update your branch from `main`, keep both names, and push again. If any step of this is unfamiliar, work through [this Git branching tutorial](https://learngitbranching.js.org/?locale=en_US) and ask your TA.

</div>
