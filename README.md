# IgxInputGroup – ラベルと入力の間隔を広げたい

Ignite UI for Angular の Input Group (入力グループ) で、ラベルと入力の間隔を広げるサンプルです。
Material テーマの入力グループでは、入力に値があるとき、ラベルが入力の上に小さく表示されます。
このサンプルでは、CSS カスタムプロパティ `--ig-caption-margin-bottom` をラベルに指定してラベルを上に動かし、入力との間隔を広げています。

詳しい解説は、KB 記事「[IgxInputGroup – ラベルと入力の間隔を広げたい](https://kb.jp.infragistics.com/?p=80000)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 既定の間隔の入力グループと、間隔を広げた入力グループ (`wide-gap` クラス) を並べています。
- [src/app/home/home.scss](src/app/home/home.scss): `wide-gap` クラスの中のラベルに `--ig-caption-margin-bottom` を指定しています。ラベルが上に動く分、入力グループの高さも `--size` で広げています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
