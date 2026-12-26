# Changelog

## Unreleased

## 1.4.0

### Added

- Check the exit code for an approved folder command in chat and open the linked folder view without running the command again.

### Security

- Paths and file names stay out of the card and model input. Expand the task for a temporary, filtered preview on authorized devices. The same two fixed commands still require approval for every run.

### Upgrade

- Requires Aides 0.8.3 with chat summary support. Existing folders and permissions stay unchanged.

## 1.3.0

### Added

- Ask a local Chat model in English or Simplified Chinese to propose either of the two fixed folder commands.

### Security

- Each run still requires approval on the device that made the request. Neither command changes your files.

## 1.2.0

### Changed

- This development milestone moved the folder view to shared English and Simplified Chinese messages with native presentation 3.

### Upgrade

- The development build required Aides 0.7.0. Existing data and permissions stayed unchanged.

## 1.1.0

### Improved

- This development milestone identified the selected folder and made the path and entry names selectable without adding commands.

### Upgrade

- The development build required Aides 0.6.0 and native presentation 2 on paired clients. Existing data kept its format.

## 1.0.0

### Added

- Inspect a folder in a native view with two fixed macOS commands, each authorized separately.
- Run commands only through explicit view actions and show only successful results within the output limit.
