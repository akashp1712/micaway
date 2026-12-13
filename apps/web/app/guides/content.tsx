export const guides = [
  {
    slug: "automatically-mute-microphone-mac",
    category: "Setup",
    title: "How to automatically mute your Mac microphone",
    description:
      "Set up hands-free muting with MicAway and AirPods. Check your microphone, calibrate a turn and test what another person on the call can hear.",
    answer:
      "With MicAway running, face your Mac to set your forward position. On a supported call, turn your head to mute the microphone. Face the screen again to let MicAway restore the input it muted.",
    screen: "away",
    caption:
      "The menu shows how far you’ve turned and whether the input is muted.",
    body: (
      <>
        <h2>What do I need?</h2>
        <p>
          Use a Mac running macOS 14 or later, AirPods with dynamic head
          tracking and a microphone that macOS can mute. The AirPods supply the
          motion data. Your meeting can use a different microphone, such as the
          one built into your Mac.
        </p>
        <h2>Set up your first call</h2>
        <ol>
          <li>
            Follow the <a href="/install.md">preview installation guide</a>. The
            free, open-source preview is ad-hoc signed and hasn’t been notarized
            by Apple. Use the official GitHub release and review the
            first-launch instructions.
          </li>
          <li>
            Wear your AirPods, open MicAway from the menu bar and allow Motion
            access. Face the screen where you normally look while speaking, then
            choose <strong>Calibrate</strong>.
          </li>
          <li>
            Join a test call in an allowed app. In the app’s audio settings,
            check which microphone the call uses. Leave the meeting’s mute
            control off for this test.
          </li>
          <li>
            Ask a colleague to listen as you say “one” facing the screen, “two”
            after the MicAway menu shows muted and “three” after you face
            forward again. They should hear one and three.
          </li>
        </ol>
        <h2>What if the other person hears all three?</h2>
        <p>
          If the menu stays live, check <strong>Allowed apps</strong> and{" "}
          <strong>Never mute during</strong>. Close other apps using your mic
          for the test. If the menu shows muted but audio still reaches the
          call, try the built-in input. Some virtual microphones don’t support
          device mute.
        </p>
        <p>
          Use your meeting app’s mute button whenever you need to stay muted.
          MicAway releases its mute if head tracking stops. The shortcut{" "}
          <kbd>⌥⌘M</kbd> pauses or resumes automation.
        </p>
      </>
    ),
  },
  {
    slug: "airpods-head-tracking",
    category: "AirPods",
    title: "How AirPods head tracking works on Mac calls",
    description:
      "Check which AirPods support MicAway, set the forward angle, tune sensitivity for a second monitor and troubleshoot missing head motion on a Mac.",
    answer:
      "MicAway uses the direction your AirPods face to estimate how far you’ve turned from your screen. It reads motion locally on your Mac. It doesn’t use your camera, listen to audio or track your eyes.",
    screen: "calibrate",
    caption: "Set forward while looking at the screen you use for calls.",
    body: (
      <>
        <h2>Which AirPods can I use?</h2>
        <p>
          Check for dynamic head tracking. Supported families include AirPods 3
          and 4, AirPods Pro 1 and 2, and AirPods Max. Availability depends on
          the model, connection and macOS version. Bluetooth audio alone doesn’t
          confirm that motion data is available.
        </p>
        <h2>How do I avoid muting on a second monitor?</h2>
        <p>
          Look at the middle of your normal working area and choose{" "}
          <strong>Calibrate</strong>. Then look at the far edge of the second
          monitor and note the angle in MicAway. Compare it with the angle you
          reach when you turn to speak to someone beside you.
        </p>
        <p>
          In <strong>Advanced → Sensitivity</strong>, choose a mute angle
          between those two readings. For example, if the monitor is at 30° and
          your side conversation is at 55°, try the default 45°. The range is
          25° to 65°. Higher sensitivity makes a smaller turn enough to mute.
        </p>
        <p>
          If the angles overlap, MicAway can’t tell those two movements apart.
          Pause automation with <kbd>⌥⌘M</kbd> and use the call’s own mute
          control.
        </p>
        <h2>Why does the menu say “Motion paused”?</h2>
        <p>
          A call can switch AirPods into headset mode and interrupt motion data.
          MicAway releases its mute if the headphones disconnect or samples stop
          for more than 1.5 seconds. When samples return, check the menu before
          continuing.
        </p>
        <p>
          If motion disappears after an update, check{" "}
          <strong>
            System Settings → Privacy &amp; Security → Motion &amp; Fitness
          </strong>
          . Each ad-hoc signed preview build may need permission again. See the{" "}
          <a href="/compatibility.md">compatibility notes</a> for other
          limitations.
        </p>
      </>
    ),
  },
  {
    slug: "zoom-meet-teams-auto-mute",
    category: "Meetings",
    title: "Auto-mute on Zoom, Google Meet and Teams for Mac",
    description:
      "Set up MicAway for Zoom, Teams and Google Meet. Learn why the microphone icon can stay open, how browser permissions work and how to check your input.",
    answer:
      "MicAway mutes the Mac input device. Zoom, Google Meet and Teams can still show an open microphone because their own mute buttons haven’t changed. Check the input and test with another person before relying on it.",
    screen: "advanced",
    caption: "Choose which apps can trigger automatic muting in Advanced.",
    body: (
      <>
        <h2>Which app should I allow?</h2>
        <p>
          Start with <strong>Advanced → Use in → Selected apps</strong>. In a
          fresh installation, these apps are already on the allowed list. If you
          upgraded from an earlier preview, check your saved settings.
        </p>
        <ul>
          <li>
            <strong>Zoom and Microsoft Teams.</strong> For a desktop call, check
            that the desktop app is allowed. If you joined through a web link
            and stayed in the browser, check the browser instead.
          </li>
          <li>
            <strong>Google Meet.</strong> Chrome, Safari, Arc and Firefox are
            included by default. Allowing a browser applies to every tab.
            MicAway can’t tell a Meet tab from a recording tab in the same
            browser.
          </li>
          <li>
            <strong>Slack huddles and FaceTime.</strong> Both apps are included.
            Add one to <strong>Never mute during</strong> if you want automatic
            muting to stay off whenever it uses the microphone.
          </li>
        </ul>
        <h2>Why does it work in one call but not another?</h2>
        <p>
          Compare the input selected inside each app. A USB microphone or
          virtual audio device may behave differently from your Mac’s built-in
          microphone. In Selected apps mode, an unrecognized or unselected app
          using the mic at the same time also prevents automatic muting.
        </p>
        <h2>Will turning back unmute me in Zoom?</h2>
        <p>
          A mute you set in the meeting app stays set. MicAway restores only
          inputs it muted itself. For a private conversation, use the meeting
          mute control before you start speaking. Loss of motion data can
          release MicAway’s mute.
        </p>
        <p>
          Follow the{" "}
          <a href="/guides/automatically-mute-microphone-mac">
            three-word call test
          </a>{" "}
          to check what reaches the far end.
        </p>
      </>
    ),
  },
  {
    slug: "mac-apps-for-remote-work",
    category: "Remote work",
    title: "Four useful Mac tools for remote meetings",
    description:
      "Join calls from the menu bar, quiet notifications, mute your mic when you turn away or record a walkthrough. Choose a Mac tool for the task you have.",
    answer:
      "For a day of video calls, try MeetingBar for joining meetings, macOS Focus for notifications, MicAway for hands-free muting and OBS Studio for recording a walkthrough. Only MicAway needs compatible AirPods.",
    screen: "listening",
    caption: "MicAway’s menu shows when the microphone is live during a call.",
    body: (
      <>
        <p>
          We make MicAway. Here’s when we’d use it and when another tool fits
          better.
        </p>
        <h2>1. Join a call without hunting for the invite</h2>
        <p>
          <a href="https://meetingbar.app/">MeetingBar</a> is an open-source
          menu bar app that shows upcoming meetings and lets you join from the
          calendar event. It’s useful when you switch between meeting services
          throughout the day. Check that your calendar event contains the
          meeting link.
        </p>
        <h2>2. Keep alerts off a shared screen</h2>
        <p>
          Open <strong>System Settings → Focus</strong> on your Mac. Create a
          Work focus, review which people and apps can interrupt you, then turn
          it on before sharing. Close any windows you don’t want to show. Focus
          controls notifications and leaves your microphone alone.
        </p>
        <h2>3. Mute a quick aside at your desk</h2>
        <p>
          <a href="/#demo">MicAway</a> is a free, open-source Mac menu bar app
          for calls in a shared room. Turn away to mute a supported input and
          face forward to restore it. You’ll need macOS 14 or later and AirPods
          with dynamic head tracking. The developer preview is ad-hoc signed and
          hasn’t been notarized.
        </p>
        <p>
          If you regularly turn to a second screen while talking,{" "}
          <a href="/guides/airpods-head-tracking">check your turning angles</a>{" "}
          first. For confidential conversations or calls without AirPods, use
          the meeting app’s mute button.
        </p>
        <h2>4. Record a walkthrough instead of scheduling a call</h2>
        <p>
          <a href="https://obsproject.com/">OBS Studio</a> is a free,
          open-source recording tool. Choose the window and audio sources you
          want in the recording. Make a short test clip and play it back to
          check that your voice is clear and only the intended window is
          visible.
        </p>
        <p>
          For a narrated recording, keep MicAway paused with <kbd>⌥⌘M</kbd> if
          you need to look away to read notes. Check the menu to confirm the
          paused state.
        </p>
      </>
    ),
  },
] as const;
