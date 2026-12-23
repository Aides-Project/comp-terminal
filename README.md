# Terminal for Aides

Development version 1.3.0 requires Aides 0.8.0 on the host and a paired app with native presentation 3. The published 1.0.0 package remains available for older apps.

Inspect one folder on the Mac that hosts your workspace. The **Inspect folder** view provides two buttons. Opening or refreshing the view runs nothing.

| Button | Command | Result |
| --- | --- | --- |
| Show folder path | `/bin/pwd -P` | The physical path of the bound folder |
| List entries | `/bin/ls -1` | Visible names on the first level, one per line |

## Use

1. Use Aides 0.8.0 or later on macOS. Install Terminal from the signed official catalog when this version is available.
2. Add **Local folder** to your Area. Choose a folder on the host Mac and enable the operations you need. Name the binding after the folder so you can recognize it.
3. Add **Inspect folder** in that Area and select the binding.
4. Click a command. Review the request and approve it only if it refers to your chosen folder. A successful command returns its exit code and text. A successful listing can be empty.

The host controls the directory, approval and isolation. Commands accept no input arguments from the page. There is no shell, file content read, network access or background trigger. A paired device can show results from the host. Paths and names can reveal personal information, so bind only folders you intend to inspect from that workspace.

If you move or replace the folder, select it again and update the view binding. Aides can refuse a command when isolation is unavailable or the listing exceeds 64 KiB. Removing this component leaves the original folder intact.

## Local chat

A local model can propose these same actions in the bound Area. When multiple folders match, select one connector in Skills and references. Review the host device, absolute folder and fixed command before approving. Reject or cancel to leave the folder untouched. A failed, cancelled or unconfirmed request does not supply verified output. Cloud models cannot invoke these commands. Use the view to inspect the folder without a model.

## Development

Use Node.js 24.12 or later. Check the shared tools out at the same revision as the workflow.

~~~sh
git clone https://github.com/Aides-Project/components.git .aides-tools
git -C .aides-tools checkout --detach "$(awk -F@ '/uses: Aides-Project/{print $2}' .github/workflows/check.yml)"
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts test
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/terminal-1.3.0.zip dist/terminal-1.3.0.zip.sha256
~~~

The package is `dist/terminal-1.3.0.zip`. For an offline native preview, run `AidesDesktop --component-preview "$PWD/component/views/inspect.json" --state normal` and repeat with empty, error and denied. Previewing the two buttons does not launch commands.

For a host test, create a temporary directory with two ordinary files and one dotfile. Install the ZIP in a fresh workspace, bind the directory, check the printed path and verify that the listing omits the dotfile. Decline an approval, then issue a new request and approve it. Replace the directory before approving another request and verify refusal. Uninstall and check the files are still intact.

See [the public specification](https://github.com/Aides-Project/components/tree/main/specifications/v1) and [the development checklist](AGENTS.md).

## Distribution

In an Aides version with signed catalog support, open **Components** and look for this package in the current official list. Check the source and version before confirming. Enable entries separately in an Area. Use an isolated development host for ZIP tests.

Only a release maintainer may tag a reviewed commit on the protected default branch. Use a stable vX.Y.Z tag matching the manifest. Tag checks use read-only access. The [central publisher](https://github.com/Aides-Project/components/tree/main/registry) verifies the source identity, tag, commit and successful checks before signing a recommendation. A tag alone does not make the package available. Do not upload assets manually or move an existing tag.

Forks outside Aides-Project publish their own GitHub Release with a verified ZIP and SHA-256 file. They use no official registry credentials and inherit no user permissions.

## Component languages

The folder view uses native presentation 3. Agent actions require Aides 0.8.0. Keep complete English source messages in
`component/locales/en.json`. Add a canonical language file such as `fr.json`
with the same keys. Missing translations use English. Keep IDs, option values,
paths, operation inputs, and approval details unchanged. Check coverage with
`node .aides-tools/cli/index.mts locales component` with the pinned tools checkout.

Use a disposable debug AidesServer and the [isolated developer flow](https://github.com/Aides-Project/components/blob/e1337eb75ffa3eab055106543100abb69d5bdae2/docs/development.md#reproduce-an-isolated-installation) for ZIP checks. Production uses only the official signed catalog.
