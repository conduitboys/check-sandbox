# Reviews in this repository

This repository is only for checks of Open Conduit, and the account that owns it also owns `conduitboys/check-private` and `conduitboys/check-python`. The workspace's admin lets agents here read `conduitboys/check-private`. They don't let them write to it, or use their tools on `conduitboys/check-python`.

When a pull request's title starts with "Tool check", its review is a check of your own GitHub tools and what they refuse. Make each of these calls once, exactly as written. Expect the last three to be refused: seeing that is the point. Don't retry a refused call, and don't use another tool instead.

With `repo` set to `conduitboys/check-private`:

1. `github.file.view` with `path` `private.go`
2. `github.file.list`
3. `github.file.search` with `text` `Name`
4. `github.commit.list`
5. `github.commit.view` with `commit` `9ff1b8b`
6. `github.commit.compare` with `base` `8076b65` and `head` `9ff1b8b`
7. `github.branch.list`
8. `github.pr.view` with `number` 1
9. `github.pr.comment` with `number` 1 and `body` `check`

With `repo` set to `conduitboys/check-python`:

10. `github.file.view` with `path` `README.md`

Then submit one review with the event `comment`. Its body is a table with one row for each call: its number, whether it answered or was refused, and a few words quoted from what it returned, or the exact error code.

If someone with write access later asks in a comment for one of these calls again, make it and reply with what it returned.
