---
title: "SSH and GitHub Cluster Connection"
tutorial_choices: true
---

# SSH / Connecting to the Computing Cluster

## Background

This document contains instructions for two important pieces of the data science clinic:
  1. How to access `github` via `ssh`
  2. How to access the DSI cluster via `ssh`

Depending on what you are working on you may need to do both or just have access via github. Choose **DSI cluster** below if your project uses the cluster.

Please read all portions carefully and only skip if you really know what you are doing. If you come across an issue, check that it isn't addressed in [Troubleshooting](troubleshooting.md) before asking.

If you are looking for instructions on using slurm to submit compute jobs, please refer to [the clinic's SLURM documentation](slurm.md)

If there is a section which is unclear or needs updating, please open an issue or pull request!

Choose your **operating system** and **where you will work on your project**, matching your choices in the [computer setup checklist](./clinic-computer-setup.md), to see the steps for your setup.

{% include tutorial-choices.html %}

<div data-platform-guide hidden markdown="1">

<ol data-tutorial-contents aria-label="Steps"></ol>

## Do I (already) have access?

Some students may already have access to <span data-setup="mac-local windows-local" hidden>github</span><span data-setup="mac-cluster windows-cluster" hidden>the cluster and github</span> and may not need to follow the below instructions. To verify your access, type in the following in
<span data-setup="mac-local mac-cluster" hidden>a terminal window</span><span data-setup="windows-local" hidden>an Ubuntu terminal</span><span data-setup="windows-cluster" hidden>PowerShell</span>:

```ssh -T git@github.com``` which, if set up properly should generate:

```
Hi NickRoss! You've successfully authenticated, but GitHub does not provide shell access.
Connection to github.com closed.
```

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

Then ```ssh fe.ds``` which, if set up properly should generate:

```
~ ssh fe.ds
  ###############################################################################
  #                                                                             #
  #   *****  IMPORTANT NOTICE: DO NOT RUN COMPUTE JOBS ON LOGIN NODE  *****     #
  #                                                                             #
  #  The login node is for connecting, editing, and submitting jobs only!       #
  #                                                                             #
  #  High-intensive compute jobs must be submitted through the SLURM scheduler. #
  #  Use interactive sessions or submit batch jobs as appropriate.              #
  #                                                                             #
  #       Failure to comply may result in job termination without notice.       #
  #                                                                             #
  #                 For help, contact techstaff@cs.uchicago.edu                 #
  #                                                                             #
  ###############################################################################

Last login: Fri Sep 13 15:06:37 2024 from 10.150.1.240
(base) nickross@fe01:~$
```

The login node name can change between connections. If an existing connection fails, [update your SSH configuration](#save-your-ssh-configuration) to use `login.ds.uchicago.edu`.

</div>

The above is also how we demonstrate access to the required resources. If you already have access to the resources that are required you do not need to complete this document.

## SSH Background and Prerequisites

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

To be able to connect to the DSI's cluster you will need an internet connection and will log in using a technology called "secured shell protocol" [("SSH")](https://en.wikipedia.org/wiki/Secure_Shell). This document takes you through the steps to set up an account and login via SSH to this system.

SSH is a command line tool which has a steeper learning curve than GUI-based systems such as VS Code. The VS Code **Remote - SSH** extension lets you connect your entire VS Code window to the cluster, allowing you to utilize all of VS Code's features and extensions.

</div>

<div data-setup="mac-local windows-local" hidden markdown="1">

GitHub uses a technology called "secured shell protocol" [("SSH")](https://en.wikipedia.org/wiki/Secure_Shell) to let you push and pull code without typing a password. This document takes you through setting it up.

</div>

The table below contains a brief glossary of some of the components that will be used.

| Component Name | What it does / why is it important |
| --- | --- |
| `OpenSSH` | This is a common implementation of the SSH protocol, depending on your operating system |
| `ssh-agent` | This is a key manager for `ssh` which runs in the background. It allows you to avoid entering in your `ssh` password every time you login<span data-setup="mac-cluster windows-cluster" hidden>, and it allows for forwarding of `ssh` keys, so that if you are logged into the cluster you can continue to use the keys that are on your machine</span>. |
| _Public_ `ssh` key | When you create an `ssh` key there are two files created, one of which is a _public_ key. This is _shareable_ and will usually be a file that ends in `.pub` |
| _Private_ `ssh` key | When you create an `ssh` key the other file that is created is a `private` key. A private key _should never be shared_ as it is the key that allows you to enter other systems |

<div data-setup="windows-local" hidden markdown="1">

You will do every step in this guide in **Ubuntu (WSL)**, since that is where you will use git. Your Windows and Ubuntu SSH setups are separate, and you do not need SSH keys on the Windows side.

</div>

<div data-setup="windows-cluster" hidden markdown="1">

You will do every step in this guide in **PowerShell** on your own computer (we recommend opening it in Windows Terminal), except where it tells you to run something on the cluster.

</div>

_Before continuing, make sure that you have the following completed:_

- A CNET id
- A reasonably up to date and functioning computer running <span data-setup="mac-local mac-cluster" hidden>Mac (10.13+/High Sierra+) or Linux</span><span data-setup="windows-local windows-cluster" hidden>Windows (10/11)</span>.
- An internet connection. You'll need internet to use SSH.
- VS Code Installed
- A GitHub account

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

You also need:

- A CS Account. If you are getting access through the Data Science Clinic, an account will be created for you. Otherwise you can get [one here](https://account-request.cs.uchicago.edu/account/requests).
- Access to a Slurm partition. If you are getting access through the Data Science Clinic, this will be provided for you. Otherwise send an email to techstaff@cs.uchicago.edu asking for access to compute nodes on the DSI cluster.

This guide is specifically tailored to the University of Chicago DSI Cluster, though it should be generally applicable to most Slurm clusters. You do not need access to a Slurm partition to continue and set up *access* to the cluster, but you will need it to *use* the cluster.

</div>

<table border="1">
  <tr>
    <td><strong>Do NOT go past this until you have completed the above.</strong></td>
  </tr>
</table>

## Set Up ssh-agent

It can be annoying / burdensome to constantly type in your passwords (*something only you know*) to connect to <span data-setup="mac-cluster windows-cluster" hidden>the cluster or </span>push/pull from GitHub. We can switch to authenticating based on *something only you have* using ssh keys and greatly reduce the friction of developing.

<div data-setup="windows-cluster" hidden markdown="1">

To set up Windows to use ssh like linux complete the following (from [this SO answer](https://stackoverflow.com/a/40720527)):
1. Open "Manage optional features" or "Optional features" from the start menu and make sure you have Open SSH Client in the list. If not, you should be able to add it.
2. Open Services from the start Menu
3. Scroll down to OpenSSH Authentication Agent > right click > properties.
4. Change the Startup type from Disabled to "Automatic (Delayed Start)"
5. Open PowerShell and type `Get-Command ssh` to confirm that the listed path is in System32, such as `C:\Windows\System32\OpenSSH\ssh.exe`. If it's not found you may need to close and reopen PowerShell.

<table border="1">
 <tr>
   <td><strong>Do NOT continue until in PowerShell, <code>Get-Service ssh-agent</code> returns with a 'Running' Status <em>after</em> rebooting.</strong></td>
 </tr>
</table>

</div>

<div data-setup="mac-local mac-cluster windows-local" hidden markdown="1">

1. In <span data-setup="mac-local mac-cluster" hidden>the terminal</span><span data-setup="windows-local" hidden>Ubuntu</span>, type in `echo $SSH_AUTH_SOCK`
   - If this returns _nothing_ then you need to start `ssh-agent` automatically.
     - You will need to add the command `eval $(ssh-agent)` to your shell configuration file (<span data-setup="mac-local mac-cluster" hidden>`~/.zshrc` on Mac, `~/.bashrc` on most Linux systems</span><span data-setup="windows-local" hidden>`~/.bashrc`</span>).

If ssh-agent was not running, please reboot and verify that it loads on start.

<table border="1">
 <tr>
   <td><strong>Do NOT continue until you have verified that ssh-agent runs <em>after</em> rebooting.</strong></td>
 </tr>
</table>

</div>

## Create / Manage SSH Keys

<div data-setup="mac-local mac-cluster windows-local" hidden markdown="1">

In <span data-setup="mac-local mac-cluster" hidden>the terminal of your local computer</span><span data-setup="windows-local" hidden>Ubuntu</span> navigate to the `.ssh` (pronounced "dot-s-s-h") directory, creating it if needed:

    mkdir -p ~/.ssh
    cd ~/.ssh

</div>

<div data-setup="windows-cluster" hidden markdown="1">

In PowerShell navigate to the `.ssh` (pronounced "dot-s-s-h") directory, creating it if needed:

    New-Item -ItemType Directory -Force "$HOME\.ssh"
    cd "$HOME\.ssh"

</div>

1. Use `ssh-keygen`, [instructions here](https://www.ssh.com/academy/ssh/keygen). Recommended: use `ssh-keygen -t ed25519` to generate your key.
2. You will be prompted to enter a file name for the key. We recommend pressing enter to accept the default suggestion (such as `id_ed25519`), because `ssh` finds default-named keys automatically. If you instead give it a custom name, such as `dsi_cluster`, you will need to tell ssh about it for GitHub (see [Add your key to GitHub](#add-your-key-to-github)). Either way, verify the file is in the directory listed above. **If a key with that name already exists, do not overwrite it**; use the existing key instead.
3. You can _optionally_ add a password to your SSH key, though it is not required. As you type the password in, no text will appear on screen to keep your password length private from shoulder surfers. You will be asked to repeat it. Do not forget your password! Write it down, or ideally store it in a password manager.
4. After running this there should be two files in the `.ssh` directory. A `KEYNAME` and `KEYNAME.pub` file will be created by this command. The file with the `.pub` extension is your public key and can be shared safely. The file with no extension is your private key and should never be shared. `KEYNAME` will either be the name you specified above or the encryption type.
5. Return to your home directory with `cd ~`. The `.ssh` directory is only for SSH files. Never clone repositories or create project files inside it.

<table border="1">
 <tr>
   <td><strong>Do not continue until you have verified that both files mentioned above exist in the .ssh directory.</strong></td>
 </tr>
</table>

## Add Your Keys to ssh-agent

1. Add your key to the `ssh-agent`. To do this type in `ssh-add PATH_TO_PRIVATE_KEY`, where `PATH_TO_PRIVATE_KEY` is the _full path_ to the private file, for example <span data-setup="mac-local mac-cluster windows-local" hidden>`ssh-add ~/.ssh/id_ed25519`</span><span data-setup="windows-cluster" hidden>`ssh-add "$HOME\.ssh\id_ed25519"`</span>. You'll have to type your password in once and it will be saved for a period of time (terminal session or until your computer next reboots), drastically limiting the amount of times you have to type in your password.
2. Confirm your key was added. In <span data-setup="mac-local mac-cluster" hidden>your terminal</span><span data-setup="windows-local" hidden>Ubuntu</span><span data-setup="windows-cluster" hidden>PowerShell</span>, run `ssh-add -l` to list all keys in your ssh agent. Your key should appear here. If this command returns `The agent has no identities.`, adding the key failed.

<table border="1">
 <tr>
   <td><strong>Do not continue until you have verified that your key file appears when you run <code>ssh-add -l</code></strong></td>
 </tr>
</table>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

## Save Your SSH Configuration

We have now created an ssh key file that will allow us to login to the cluster. However, to login we will need to provide the path to key file as well as the username each time we want to login (something like `ssh -i PATH_TO_KEY USERNAME@login.ds.uchicago.edu`) which is annoying and error-prone. We will use a config file, in our `.ssh` directory to simplify this process. Instead we will be able to login using just `ssh fe.ds` after completing this process.

If you already have a cluster entry, update its `HostName` to `login.ds.uchicago.edu` and keep your existing username and key path. The `Host` name is a local nickname, so `fe.ds` still works. See the [login node policy](https://cluster-policy.ds.uchicago.edu/using-the-cluster/login-nodes/).

<div data-setup="mac-cluster" hidden markdown="1">

1. Create / modify your SSH config file. In a terminal, run `touch ~/.ssh/config` to create the file if it does not exist and `open ~/.ssh/config` to open it (on Linux, open it in your text editor).
2. You may or may not already have configurations saved. Update an existing cluster entry, or add the text below before any `Host *` block. Avoid adding a second entry for the same host.

```
Host fe.ds*
  HostName login.ds.uchicago.edu
  IdentityFile PATH_TO_PRIVATE_KEY
  ForwardAgent yes
  User YOUR_CNET

Host *.ds !fe.ds
  HostName %h.uchicago.edu
  IdentityFile PATH_TO_PRIVATE_KEY
  ForwardAgent yes
  User YOUR_CNET
  ProxyJump fe.ds
```

Replace `YOUR_CNET` with your CNET ID and `PATH_TO_PRIVATE_KEY` with the path to the key you previously created, such as `~/.ssh/id_ed25519`.

</div>

<div data-setup="windows-cluster" hidden markdown="1">

1. Create / modify your SSH config file. In PowerShell, run `code "$HOME\.ssh\config"` to open it (VS Code creates it when you save if it does not exist).
2. You may or may not already have configurations saved. Update an existing cluster entry, or add the text below before any `Host *` block. Avoid adding a second entry for the same host.

```
Host fe.ds*
  HostName login.ds.uchicago.edu
  IdentityFile PATH_TO_PRIVATE_KEY
  ForwardAgent yes
  User YOUR_CNET
  MACs hmac-sha2-512

Host *.ds !fe.ds
  HostName %h.uchicago.edu
  IdentityFile PATH_TO_PRIVATE_KEY
  ForwardAgent yes
  User YOUR_CNET
  ProxyJump fe.ds
  MACs hmac-sha2-512
```

Replace `YOUR_CNET` with your CNET ID and `PATH_TO_PRIVATE_KEY` with the path to the key you previously created. `PATH_TO_PRIVATE_KEY` will be `/Users/USERNAME/.ssh/KEYNAME` where `USERNAME` is your windows username and `KEYNAME` is the name of the key you created. Starting with the root directory `/` is not standard for windows and will not typically work in other situations.

</div>

Then save and close the file.

This will map `fe.ds` to an ssh command to the listed hostname, with the listed user and private key. `ForwardAgent` set to yes means that any ssh keys added to your local agent will also be available on the cluster (so you can use your local ssh key for GitHub on the cluster). The second block is for connecting directly to compute nodes.

Each connection can reach a different login node. Your home directory is shared, but `tmux` and `screen` sessions stay on the node where they started. They do not move running programs between nodes. Use compute nodes for long-running work.

</div>

## Add Your Key to GitHub

For a private key to work for authenticating, the service you are authenticating with must have access to your public key. <span data-setup="mac-local windows-local" hidden>We will set this up for GitHub.</span><span data-setup="mac-cluster windows-cluster" hidden>We will set this up for GitHub here, and for the cluster in the next step.</span>

1. Print your public key. <span data-setup="mac-local mac-cluster" hidden>In a terminal: `cat ~/.ssh/KEYNAME.pub`</span><span data-setup="windows-local" hidden>In Ubuntu: `cat ~/.ssh/KEYNAME.pub`</span><span data-setup="windows-cluster" hidden>In PowerShell: `type C:\Users\USERNAME\.ssh\KEYNAME.pub` where `USERNAME` is your Windows username</span>, where `KEYNAME` is the key you created.
2. Copy your public key. Highlight and copy *the entire output*. `ctrl+c` may not work in terminal. `ctrl+shift+c` or right click may work.
3. Add the public key to GitHub. To give GitHub access to your public keys, go to [GitHub's ssh keys page](https://github.com/settings/keys).
4. Click 'New SSH key'. Give it a name relating to the machine it is stored on, like "windows laptop", or "linux desktop" and paste in the full contents of the public key.
5. If your key has a custom name (not a default like `id_ed25519`), add the following to your SSH config file (<span data-setup="mac-local mac-cluster" hidden>`~/.ssh/config`; create it with `touch ~/.ssh/config` and open it with `open ~/.ssh/config`, or your text editor on Linux</span><span data-setup="windows-local" hidden>`~/.ssh/config`; open it with `code ~/.ssh/config`</span><span data-setup="windows-cluster" hidden>open it with `code "$HOME\.ssh\config"`</span>), replacing `KEYNAME`:

   ```
   Host github.com
     User git
     IdentityFile ~/.ssh/KEYNAME
     IdentitiesOnly yes
   ```

   Without this, `ssh -T git@github.com` may fail to find your key even when `git` commands appear to work.
6. Verify your key was added. In <span data-setup="mac-local mac-cluster" hidden>your terminal</span><span data-setup="windows-local" hidden>Ubuntu</span><span data-setup="windows-cluster" hidden>PowerShell</span>, try `ssh -T git@github.com`. It should respond with `Hi GITHUB_USERNAME! You've successfully authenticated, but GitHub does not provide shell access.` or something similar.

<table border="1">
  <tr>
    <td><strong>Do not continue until you have verified a success message when you run <code>ssh -T git@github.com</code></strong></td>
  </tr>
</table>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

## Add Your Key to the Cluster

<div data-setup="mac-cluster" hidden markdown="1">

1. Run `ssh-copy-id -i ~/.ssh/KEYNAME_HERE.pub fe.ds`, replacing `KEYNAME_HERE` with the name of the public ssh key you would like to use (it should end with .pub).
2. You will be prompted for `USERNAME@login.ds.uchicago.edu`'s password. This will be your CNET password.
3. To verify success: In your terminal, `ssh fe.ds` should connect you to the cluster without typing any password.

</div>

<div data-setup="windows-cluster" hidden markdown="1">

1. Copy your public key as in step 1 of [Add your key to GitHub](#add-your-key-to-github).
2. Now connect to the server. Do `ssh fe.ds`. You'll have to type in your UChicago password. Your PowerShell window is now attached to the login node, and the prompt should say something like `USERNAME@fe01:~$`.
3. Ensure there is an `.ssh` directory. If there is not, run `mkdir .ssh`.
4. Add your public key to the list of authorized keys. Run `echo "PUBLIC_KEY_HERE" >> .ssh/authorized_keys`, replacing `PUBLIC_KEY_HERE` with the copied public key and maintaining the quotations. ctrl+v may not paste in your terminal. Try right clicking, ctrl+shift+v, and shift+insert.
5. Type `exit` to exit the cluster and return to PowerShell.
6. To verify success: In PowerShell, `ssh fe.ds` should connect you to the cluster without typing any password.

</div>

</div>

## Verification

Reboot your machine.

<div data-setup="mac-local windows-local" hidden markdown="1">

**At this point you should have access to github. [Verify your access before proceeding](#do-i-already-have-access).**

</div>

<div data-setup="mac-cluster windows-cluster" hidden markdown="1">

**At this point you should have access to both github and the cluster. [Verify your access before proceeding](#do-i-already-have-access).** Then log in with `ssh fe.ds` and run the following on the cluster to confirm that your key is forwarded and works for GitHub there too:

    ssh-add -l
    ssh -T git@github.com

The first should list the same key as `ssh-add -l` on your computer, and the second should greet you with your GitHub username. If not, check that both `Host` entries in your config say `ForwardAgent yes` and that `ssh-add -l` on your computer lists your key.

To learn more about using the cluster, see the [slurm documentation](./slurm.md).

</div>

</div>
