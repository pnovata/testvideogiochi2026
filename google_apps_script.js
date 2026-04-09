function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  try {
    // 1. Leggi i dati passati sull'URL
    var name = e.parameter.name;
    var score = e.parameter.score;
    var date = e.parameter.date;
    
    // Se la riga 1 è vuota, crea le intestazioni
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Data", "Nickname", "Punteggio"]);
      sheet.getRange(1, 1, 1, 3).setFontWeight("bold");
    }
    
    // 2. Aggiunge una riga con i dati
    sheet.appendRow([date, name, score]);
    
    // 3. Rispondi con un semplice testo per dire che è andato a buon fine
    return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
      
  } catch (err) {
    return ContentService.createTextOutput("Errore: " + err.toString()).setMimeType(ContentService.MimeType.TEXT);
  }
}

