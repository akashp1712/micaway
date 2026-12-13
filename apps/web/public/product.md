# MicAway product overview

Last updated: 2026-12-13

Current version: 0.5.4 developer preview

Official website: https://micaway.akashpanchal.com/

Source code: https://github.com/akashp1712/micaway

License: MIT

## What MicAway is

MicAway is a macOS menu-bar utility that mutes a call when the user turns away from the Mac and brings the mic back when they face it. It also works with dictation apps. It reads head direction from supported AirPods. After the user calibrates a forward position, MicAway mutes writable microphone inputs when the user turns away and restores only the inputs it muted when the user faces the Mac again.

The Mac app works locally. It does not capture audio, perform transcription, require an account or send analytics. The website separately checks GitHub for public ZIP download counts when the count comes into view.

See the [Mac microphone and meeting guides](https://micaway.akashpanchal.com/guides) for setup, troubleshooting and a call test.

## The problem

Continuous voice tools can mistake a side conversation for input. Keyboard shortcuts work, but they require the user to interrupt the conversation and remember the current mute state.

## Features

- AirPods head-direction gesture with dwell and hysteresis to reduce accidental state changes
- Continuous mute-past-angle sensitivity slider (25–65°, default 45°)
- Every App and Selected Apps operating modes
- Allowed apps seeded with common call apps and browsers; Never mute during starts empty
- Releases the microphone when head motion stops, and restores inputs it muted after a crash or an AirPods reconnect
- Safety behavior that disables automatic muting when an unselected or unidentified app is using microphone input
- Master Turnaway Muting switch for carrying or repositioning a laptop
- Safe re-centering when automatic muting is resumed
- Local operation without an account, transcription, analytics, or a network service

## Requirements

- macOS 14 Sonoma or newer
- Apple silicon or Intel Mac
- AirPods with dynamic head tracking for turnaway gestures
- A physical or virtual input device that exposes a writable Core Audio mute property

MicAway mutes the input device, not the call app's mute button, so the in-app mic icon may stay open while the room hears silence. Users should use the normal mute control in their call or voice app for deliberate muting. MicAway restores only input devices that it muted itself.

## Distribution

MicAway is free and open source under the MIT License. Version 0.5.4 is a universal developer preview. Its downloadable application is ad-hoc signed but is not Developer ID signed or notarized, so macOS may require first-launch approval.

## Limitations

- Some virtual microphones do not expose a writable mute state.
- Selected Apps works at the macOS application level, not at the browser-tab level.
- Head-motion availability depends on the AirPods model, connection state, and macOS behavior.
- MicAway is not a replacement for a meeting application's visible mute control when mute certainty is required.

## Independence

MicAway is an independent project and is not affiliated with or endorsed by Apple, OpenAI, Wispr Flow, or FluidVoice. Product names belong to their respective owners.
