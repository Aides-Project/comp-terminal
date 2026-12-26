# Terminal for Aides

## Overview

Use Terminal to check which folder your Area points to and see its contents
at a glance. The commands run on the Mac hosting your workspace, even when
you request them from a paired device.

## Features

- **Show folder path** runs `/bin/pwd -P` to display the folder’s physical path.
- **List entries** runs `/bin/ls -1` to display visible files and folders at
  the top level, one name per line.
- Ask a local Chat model in English or Simplified Chinese to propose either
  command. You can also use **Inspect folder** without a model.

Opening or refreshing the view runs nothing. A successful command returns
exit code zero and text. The view shows the text, which can be empty for a
folder with no visible entries.

After approval, a chat card shows the verified exit code for the command on
the workspace Mac. Expand the task to inspect available plain text, including
any notices about hidden or truncated lines. This preview expires within five
minutes. Paths are hidden. The model gets only the exit code. A filename that
looks like a command is still just text.

**Open in component** returns to the matching **Inspect folder** view when
its binding remains available. Opening the card or view never repeats a
command. For the full path or listing, approve a new run in the view.

## Getting started

1. In **Components**, find Terminal in the signed official catalog. Check
   the source and version, then confirm installation.
2. In your Area, add **Local folder**. Choose a folder on the host Mac,
   give the connection a recognizable name and enable the operations you need.
3. Add **Inspect folder** to the same Area and select that connection.
4. Click **Show folder path**. Check the host, absolute path and command on
   the device where you made the request before approving it. Use
   **List entries** to see the names after a separate approval.

If you move or replace the folder, select it again and update the connection
in **Inspect folder**.

## Examples

Suppose you select `/example/Project`, which contains `Draft notes.md`,
a folder called `Sources` and a hidden file called `.draft`.
**Show folder path** returns `/example/Project`. **List entries** shows
`Draft notes.md` and `Sources`. It skips `.draft` and does not look inside `Sources`.

In a Chat in that Area, try “List visible entries in the selected folder”
or “列出主机文件夹中的可见项目”. If several folders match, choose the intended
connector in **Skills and references** before asking again.

## Requirements

Terminal 1.4.0 requires Aides 0.8.3 or later on the workspace Mac and
macOS command isolation. Paired clients need native presentation 3 for
the view and the `chatSummary:1` capability. Older hosts can use a compatible
version offered by the catalog. No separate account is required. Only local models can
propose commands. Cloud models cannot invoke them.

## Permissions

Aides needs read access to the selected folder and permission to execute
each fixed command. Paths and names can reveal personal information on
paired devices. Choose only a folder you want to inspect from this workspace.

Each run needs your approval. The commands accept no custom arguments, open
no shell, read no file contents and make no network requests. They cannot
run in the background. Removing Terminal leaves the folder and its files
intact.

Aides can refuse a command if isolation is unavailable or the output exceeds
64 KiB. A failed, cancelled or unconfirmed request supplies no verified
output.

## Development

Use Node.js 24.12 or later. This development version needs the shared
tools with chat summary support. The published workflow revision predates
this feature. For local validation use a reviewed tools checkout with
that support in `.aides-tools`. Update the workflow pins together once
the reviewed tools are published.

~~~sh
node .aides-tools/cli/index.mts locales component
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts test
node .aides-tools/cli/index.mts test component test/fixtures/contracts.json
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/terminal-1.4.0.zip dist/terminal-1.4.0.zip.sha256
~~~

For an offline native preview, run
`AidesDesktop --component-preview "$PWD/component/views/inspect.json" --state normal`
and repeat with empty, error and denied. Previewing the two buttons does
not launch commands.

For a host test, create a temporary directory with two ordinary files and one dotfile.
Use the [isolated developer flow](https://github.com/Aides-Project/components/blob/828107a216a45b46ed651277db66817246dd186d/docs/development.md#reproduce-an-isolated-installation)
to install `dist/terminal-1.4.0.zip` in a disposable debug AidesServer
workspace. Bind the directory, check the printed path and verify that the
listing omits the dotfile. Decline an approval, then issue a new request
and approve it. Replace the directory before approving another request and
verify refusal. In a local-model chat, approve a listing and verify that
its card contains only the exit code. Revoke the binding and check that
the previous card no longer opens the view or displays the result. Uninstall and check the files are still intact.

See [the public specification](https://github.com/Aides-Project/components/tree/828107a216a45b46ed651277db66817246dd186d/specifications/v1) and [the development checklist](AGENTS.md).

### Component languages

The folder view uses native presentation 3. Keep complete English source
messages in `component/locales/en.json`. Add a canonical language file such
as `fr.json` with the same keys. Missing translations use English. Keep IDs,
option values, paths, operation inputs and approval details unchanged.

## Contributing

Read the [contribution guide](CONTRIBUTING.md). Include a synthetic regression
case, document permission and compatibility changes and update the
[changelog](CHANGELOG.md). Keep generated archives out of Git.

Only a release maintainer may tag a reviewed commit on the protected default
branch. Use a stable `vX.Y.Z` tag matching the manifest. Tag checks use read-only
access. The [central publisher](https://github.com/Aides-Project/components/tree/828107a216a45b46ed651277db66817246dd186d/registry)
verifies source identity, tag, commit and successful checks before signing a
recommendation. A tag alone does not make a package available. Official
GitHub Releases provide release notes only. Install through the signed
catalog in Aides. Never upload official assets manually or move an existing tag.

Independent forks outside Aides-Project publish their own GitHub Release
with a verified ZIP and SHA-256 file. They use no official registry credentials
and inherit no user permissions.

## License

[MIT](LICENSE). Retain the copyright and permission notice in copies.
