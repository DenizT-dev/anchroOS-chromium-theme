# anchroOS

**anchroOS** is a lightweight browser new-tab extension that turns the browser home screen into an operating-system-inspired workspace.

It combines search, desktop shortcuts, a taskbar, weather, a task list, a calculator, themes and a wallpaper in a responsive interface.


## Features

- **Desktop shortcuts:** Add, edit, move, remove, and pin shortcuts.
- **Dock:** Access pinned shortcuts from the taskbar.
- **Weather:** Uses your location to show local temperature and weather details from Open-Meteo.
- **To-do list:** Add, complete, and remove tasks.
- **Calculator:** Perform basic arithmetic from the taskbar.
- **Customization:** Choose between five themes and upload PNG or JPG wallpapers.
- **Localization:** English, Spanish, French, and Turkish interface translations.

  ## Localization
  
- multiple interface translations.


## Installation for Chrome / Edge / Chromium-based browsers

1. Download this repository.
2. Extract the .zip file.
3. Open `chrome://extensions` or `edge://extensions`.
4. Enable **Developer mode**.
5. Select **Load unpacked**.
6. Choose the `anchroOS` project folder.
7. Open a new tab to launch anchroOS.

## Usage

- Use the search field to search Google or open a website directly.
- Use **+** to add a new shortcut.
- Right-click a desktop shortcut to edit or remove it.
- Drag desktop shortcuts to arrange them.
- Open **Customize** to change the wallpaper or theme.
- Use the taskbar controls for tasks, calculations, and weather details.
- The weather widget requires location permission.

## Permissions and Privacy

The extension requests:

| Permission | Purpose |
|---|---|
| `geolocation` | Determine the user's location for weather |
| `api.open-meteo.com` | Retrieve current weather data |
| `api.bigdatacloud.net` | Convert coordinates into a place name |

anchroOS stores preferences, shortcuts, tasks, themes, and uploaded wallpaper data in browser storage. It does not include a backend or send user task or shortcut data to a project server.

Location coordinates are sent to the configured weather and reverse-geocoding services only when weather is loaded.


## Development
To test a change:

1. Modify the source files.
2. Reload the extension in the browser's extension manager.
3. Open a new tab.
4. Verify the affected feature and browser console for errors.

## Compatibility

The browser must allow closing tabs from the extension page for the power button to close the current browser tab successfully. Some browsers restrict this behavior.

## Contributing

Contributions are welcome:

1. Fork the repository.
2. Create a feature branch.
3. Keep changes small and focused.
4. Test the extension as an unpacked add-on.
5. Open a pull request with a clear description and screenshots when relevant.

## Beta
- its a new project, Please report bugs or translation errors.
