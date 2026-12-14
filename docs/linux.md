# Linux and Omarchy

The x64 archive targets **Omarchy with Hyprland** and traditional **X11** desktops. Hyprland support is experimental and requires one active output. Other Wayland compositors lack an input driver. Do not grant root or raw input-device access.

## 1. Install the desktop tools

On Omarchy, check the available packages first. Hyprland, grim and wtype may already be installed.

```sh
sudo pacman -S --needed grim wtype xorg-xwayland
yay -S --needed wlrctl
```

Review the [wlrctl AUR package](https://aur.archlinux.org/packages/wlrctl) before installing it. For a traditional X11 session, install **xdotool** instead. The tray also needs a desktop status-notifier host. Secure API key storage requires an unlocked Secret Service or KWallet backend.

## 2. Unpack the release

Download the Linux archive and SHA256SUMS from the [release page](https://github.com/saadkamal/opensky/releases). Run these commands from the download directory. Keep the executable and resources together.

```sh
sha256sum --check --ignore-missing SHA256SUMS
mkdir -p ~/.local/opt ~/.local/bin
tar -xzf Opensky-0.5.0-linux-x64.tar.gz -C ~/.local/opt
ln -s ~/.local/opt/Opensky-0.5.0-linux-x64/opensky ~/.local/bin/opensky
~/.local/bin/opensky
```

Check that the Linux archive is listed as OK before extracting. If the symlink already exists, inspect it before choosing whether to update it. Add `~/.local/bin` to the desktop session's PATH if necessary. To build locally, use `npm ci && npm run dist:linux` in the repository.

## 3. Bind the bar on Omarchy

Current Omarchy loads user bindings from `~/.config/hypr/bindings.lua`. Copy the [Lua snippet](../packaging/omarchy/opensky.lua) into that file. It includes floating window rules, **Super + Alt + O** to summon the bar and **Super + Alt + Esc** to stop and hide it. Check for conflicts first with `omarchy menu keybindings --print`. If the binary is outside PATH, replace both command names with the absolute path. The snippet targets the Lua configuration, not legacy hyprlang files.

Run `opensky --stop` from another terminal to test the stop path. A second plain invocation brings the existing window forward. Global Escape and Control + Space can be intercepted by the compositor.

## 4. Check your setup

Start with a blank scratch document. Keep private windows closed.

| Test | Expected result |
| --- | --- |
| `label Hello` | A temporary label appears over the desktop. |
| `screenshot` | Paste the captured image into a local image editor. |
| `type Hello` | The scratch document receives the text after focus returns. |
| `scroll down` | The document under the pointer scrolls. |
| `opensky --stop` | The bar and annotations disappear. |

The bar uses XWayland for window geometry. On Hyprland, Opensky reads logical output geometry and cursor position with hyprctl, moves the pointer using the Lua dispatcher, sends keyboard input with wtype and uses wlrctl for buttons and scrolling. Screen images come from grim. Recording uses Electron's capture stack and may depend on portal support. Check click alignment on scaled displays before relying on it. Stop if a target is offset. Linux can detect pointer movement during model work but cannot reliably detect physical typing.

Application names vary by installation. For example, `open files` uses xdg-open, `open calculator` needs gnome-calculator, and `open notes` needs Obsidian. See [the launch table](../app/linux.js) to change the mappings. For the upstream configuration syntax, see [Omarchy bindings](https://github.com/basecamp/omarchy/blob/master/config/hypr/bindings.lua) and [Hyprland dispatchers](https://wiki.hypr.land/configuring/core/dispatchers/).
