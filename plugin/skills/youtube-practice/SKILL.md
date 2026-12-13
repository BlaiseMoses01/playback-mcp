---
name: youtube-practice
description: Run a practice or study session on a YouTube video with Playback MCP: find a passage by transcript search, loop it with a speed ramp, and save it as a named section to come back to. Use when the user wants to learn, drill, transcribe, or study part of a YouTube video.
---

# Practice and study sessions with Playback MCP

These tools control the YouTube tab that the Playback MCP extension manages. If a call
reports that the extension is disconnected, ask the user to open Chrome with the extension
enabled, then call `get_state` to confirm.

## Find the passage

- If the user names a topic or a lyric ("the part about modal interchange"), call
  `search_transcript` with a short phrase, pick the best hit, and `seek` to a second or two
  before it. Use `get_transcript` with `start`/`end` when you need the surrounding lines.
- If the user gives times, use them as they are: `"1:30"`, `"90"`, and `"1m30s"` all work.
- If the user says "this part" or "from here", call `get_state` to read the current position.

## Loop it with a speed ramp

Call `loop_section` with `start` and `end` (or a saved `label`), `times`, and `speeds`. A good
default for learning something hard is a ramp such as `times: 4, speeds: [0.5, 0.75, 0.9, 1.0]`;
the last speed repeats if there are more passes than speeds.

`loop_section` returns immediately and the loop keeps running in the browser. Do not wait,
sleep, or poll. Tell the user roughly how long it will take, and use `stop_loop` if they want
to stop early.

To drill several passages in a row, use `play_sequence` with a list of clips instead.

## Save it for next time

When a passage is worth coming back to, call `save_timestamp` with a clear `label`, `time`,
and `end_time` so it becomes a loopable section. Next session, `list_timestamps` shows what was
saved and `loop_section` with that `label` picks up where they left off. If the video is not in
the library yet, `save_video` with a memorable title lets `open_video` find it later.

## Keep replies short

The user is usually listening or playing along. Confirm what is looping, at what speeds, and
for how long, in one or two lines.
