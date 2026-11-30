# Building the site

For the final build before publishing, run:

```sh
python3 scripts/build-site.py
```

This builds into a fresh temporary directory, copies the successful result into
`public/`, then removes page/feed files that Hugo no longer generates. Removed
files are backed up in a temporary directory printed by the command. The script
preserves `public/.git`, `CNAME`, and existing asset files. It never commits or
pushes anything.

An ordinary `hugo` build writes current files but can leave removed or renamed
pages behind in `public/`. This is how routes such as `/en/friends/` can survive
after their source page is gone. Use this build helper before publishing so
those pages do not return.

Continue using `hugo server` for development. Restart the server after changes
to language configuration or if an obsolete route is still served from an old
development session.
