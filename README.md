# Bookmarking Tool for VS Code

This Visual Studio Code extension allows users to bookmark files for quick access within any project. It features a user-friendly Tree View that displays bookmarks, facilitating easy navigation.

## Key Features

- **Bookmark Management**: Add and remove bookmarks for rapid access to frequently used files.
- **Persistent Storage**: Bookmarks are stored using the workspace's state, ensuring they are available across different sessions.


## Future Enhancements

Potential improvements include:
- Keyboard shortcuts for opening multiple files.
- Bookmarking folders to display their contents.
- QuickPick integration for fast bookmark searching.
- Notification system for error handling.

For installation and publishing guidance, refer to the [official documentation](https://code.visualstudio.com/api/working-with-extensions/publishing-extension). Contributions are welcome! Please modify only `extension.ts` and `provider/BookmarkTreeProvider.ts`.

## Reopen a workspace

![Illustrated sequence showing a file being bookmarked and restored](bookmark-flow.gif)

This diagram illustrates the workflow. In Explorer, right-click a file such as
`notes #1.ts` and choose **Add to Bookmark Tree**. Close and reopen the same
workspace, then select the saved file in **Explorer Bookmark**. Check that the
original file opens, including the space and literal # in its name.

The [regression test](test/reopen.cjs) uses VS Code's URI implementation and
simulates workspace persistence by serializing state between provider instances.
It checks that deleting a local bookmark leaves a remote bookmark with the same
path intact. To run it from the repository root with the VS Code CLI available,
use a temporary profile in a POSIX shell.

```sh
npm ci
npm run compile
profile=$(mktemp -d)
code --user-data-dir="$profile" --disable-extensions \
  --extensionDevelopmentPath="$PWD" --extensionTestsPath="$PWD/test/reopen.cjs"
```
