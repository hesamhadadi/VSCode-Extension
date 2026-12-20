const assert = require('node:assert/strict');
const vscode = require('vscode');
const { BookmarkTreeProvider } = require('../out/provider/BookmarkTreeProvider');

exports.run = async () => {
  let snapshot = '{}';
  function reopen() {
    const data = JSON.parse(snapshot);
    return new BookmarkTreeProvider({ workspaceState: {
      get: (key, fallback) => data[key] ?? fallback,
      update: async (key, value) => {
        data[key] = value;
        snapshot = JSON.stringify(data);
      },
    } });
  }
  const local = vscode.Uri.file('/demo/notes #1.ts');
  const remote = local.with({ scheme: 'vscode-remote', authority: 'ssh-remote+demo' });
  const first = reopen();
  await first.addItem(local);
  await first.addItem(remote);
  const second = reopen();
  const items = second.getChildren();
  assert.deepEqual(items.map(item => item.resourceUri.toString()), [local.toString(), remote.toString()]);
  assert.equal(items[0].tooltip, local.fsPath);
  await second.deleteItem(local);
  assert.deepEqual(reopen().getChildren().map(item => item.resourceUri.toString()), [remote.toString()]);
  await second.deleteAll();
  assert.equal(reopen().getChildren().length, 0);
  console.log('PASS: bookmark restoration and removal');
};
