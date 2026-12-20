import * as vscode from "vscode";

import { BookmarkTreeProvider } from "./provider/BookmarkTreeProvider";

export function activate(context: vscode.ExtensionContext) {
  const bookmarkTree = new BookmarkTreeProvider(context);

  context.subscriptions.push(
    ...[
      vscode.window.registerTreeDataProvider("qmark", bookmarkTree),
      vscode.commands.registerCommand("qmark.addItem", (args) => {
        if (args) return bookmarkTree.addItem(args);
      }),
      vscode.commands.registerCommand("qmark.removeItem", (args) => {
        return bookmarkTree.deleteItem(args.resourceUri);
      }),
      vscode.commands.registerCommand("qmark.removeAllItems", () => {
        return bookmarkTree.deleteAll();
      }),
      vscode.commands.registerCommand("qmark.refreshEntry", () => { 
        bookmarkTree.refresh();
      }),

      vscode.commands.registerCommand("qmark.openFile", (file) => {
        return vscode.commands.executeCommand("vscode.open", file.resourceUri);
      }),
    ]
  );
}

export function deactivate() { }
