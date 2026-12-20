import * as path from "path";
import * as vscode from "vscode";

import { FileSystemObject } from "./FileSystemObject";

export class BookmarkTreeProvider
  implements vscode.TreeDataProvider<FileSystemObject> {
  private items: vscode.Uri[] = [];
  private context: vscode.ExtensionContext;
  private _onDidChangeTreeData: vscode.EventEmitter<FileSystemObject | undefined | null | void> = new vscode.EventEmitter<FileSystemObject | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<FileSystemObject | undefined | null | void> = this._onDidChangeTreeData.event;

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
    const saved = context.workspaceState.get<Parameters<typeof vscode.Uri.from>[0][]>("qmarkItems", []);
    this.items = saved.map(uri => vscode.Uri.from(uri));
  }

  getTreeItem(element: FileSystemObject): FileSystemObject | Thenable<FileSystemObject> {
    return element;
  }

  getChildren(element?: FileSystemObject | undefined): vscode.ProviderResult<FileSystemObject[]> {
    if (element) {
      return [];
    }

    return this.items.map(uri => new FileSystemObject(path.basename(uri.path), uri));
  }

  addItem(uri: vscode.Uri) {
    this.items.push(uri);
    return this.saveItems();
  }

  deleteItem(target: vscode.Uri) {
    this.items = this.items.filter(uri => uri.toString() !== target.toString());
    return this.saveItems();
  }

  deleteAll() {
    this.items = [];
    return this.saveItems();
  }

  private saveItems() {
    const saved = this.context.workspaceState.update("qmarkItems", this.items.map(uri => uri.toJSON()));
    this.refresh();
    return saved;
  }
}
