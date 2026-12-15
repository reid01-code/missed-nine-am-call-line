# missed-nine-am-call-line

A believable, funny one-line excuse for missing the 9 AM call: you and your calendar are in a trial separation, and it kept the notifications. Running the program validates the excuse (one sentence, plain ASCII, under 180 characters, no alarm-clock or traffic cliches), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads it back for a byte-identical check, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
