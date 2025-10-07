# Googleスプレッドシート連携セットアップガイド

このガイドでは、お問い合わせフォームのデータをGoogleスプレッドシートに自動保存する設定方法を説明します。

## 手順1: Googleスプレッドシートを開く

1. 以下のスプレッドシートを開きます：
   https://docs.google.com/spreadsheets/d/1zM0tuP7YXsK9T9dLwqVYE3rYjku9RiJ6jTj-o3XtkHY/edit

2. シート1に以下のヘッダー行を追加してください（A1から開始）：
   - A1: タイムスタンプ
   - B1: お名前
   - C1: メールアドレス
   - D1: 電話番号
   - E1: 業種
   - F1: お問い合わせ内容

## 手順2: Google Apps Scriptを設定

1. スプレッドシートのメニューから「拡張機能」→「Apps Script」をクリック
2. 表示されたエディタに以下のコードを貼り付けます：

```javascript
function doPost(e) {
  try {
    // スプレッドシートを取得
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('シート1');
    
    // POSTデータを解析
    var data = JSON.parse(e.postData.contents);
    
    // 日本時間に変換
    var timestamp = new Date(data.timestamp);
    var jstTimestamp = Utilities.formatDate(timestamp, 'Asia/Tokyo', 'yyyy/MM/dd HH:mm:ss');
    
    // 業種の日本語変換
    var businessTypeMap = {
      'restaurant': '飲食店',
      'salon': '美容室・サロン',
      'gym': 'ジム・フィットネス',
      'school': '教室・スクール',
      'clinic': '治療院・クリニック',
      'other': 'その他'
    };
    var businessTypeJp = businessTypeMap[data.businessType] || data.businessType;
    
    // データを行に追加
    sheet.appendRow([
      jstTimestamp,
      data.name,
      data.email,
      data.phone,
      businessTypeJp,
      data.message
    ]);
    
    // 成功レスポンス
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'データが正常に保存されました'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // エラーレスポンス
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    'status': 'ok',
    'message': 'Web Appは正常に動作しています'
  })).setMimeType(ContentService.MimeType.JSON);
}
```

## 手順3: Web Appとしてデプロイ

1. コードを貼り付けたら、「保存」アイコンをクリック
2. 上部メニューから「デプロイ」→「新しいデプロイ」をクリック
3. 歯車アイコン（種類を選択）をクリックし、「ウェブアプリ」を選択
4. 以下の設定を行います：
   - 説明: 「お問い合わせフォーム」（任意）
   - 次のユーザーとして実行: 「自分」
   - アクセスできるユーザー: 「全員」
5. 「デプロイ」をクリック
6. 権限の承認を求められたら、承認します
7. **表示される「ウェブアプリ URL」をコピー**します
   （例: https://script.google.com/macros/s/AKfycby.../exec）

## 手順4: フォームにURLを設定

1. `components/CTA.tsx` ファイルを開きます
2. 25行目付近の以下の行を見つけます：
```typescript
const scriptUrl = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
```

3. `'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL'` の部分を、手順3でコピーしたURLに置き換えます：
```typescript
const scriptUrl = 'https://script.google.com/macros/s/AKfycby.../exec';
```

4. ファイルを保存します

## 手順5: テスト

1. ウェブサイトのお問い合わせフォームから試しにデータを送信
2. Googleスプレッドシートにデータが追加されているか確認

## トラブルシューティング

### データが保存されない場合

1. Google Apps Scriptのデプロイ設定で「アクセスできるユーザー」が「全員」になっているか確認
2. URLが正しくコピーされているか確認（末尾が `/exec` になっているか）
3. スプレッドシートのシート名が「シート1」になっているか確認
4. ヘッダー行が正しく設定されているか確認

### エラーログの確認方法

1. Google Apps Scriptエディタを開く
2. 左メニューの「実行数」をクリック
3. エラーがある場合、詳細が表示されます

## セキュリティについて

- このWeb Appは誰でもアクセス可能な設定になっています
- スパム対策が必要な場合は、別途reCAPTCHAなどの導入を検討してください
- スプレッドシートの共有設定は「閲覧権限」を制限し、編集は限定的にすることを推奨します

## データの形式

スプレッドシートに保存されるデータ：
- **タイムスタンプ**: 送信日時（日本時間）
- **お名前**: フォームに入力された名前
- **メールアドレス**: フォームに入力されたメールアドレス
- **電話番号**: フォームに入力された電話番号（任意）
- **業種**: 選択された業種（日本語）
- **お問い合わせ内容**: フォームに入力されたメッセージ（任意）

